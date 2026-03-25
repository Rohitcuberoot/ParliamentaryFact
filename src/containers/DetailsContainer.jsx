import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Divider, Dialog, DialogContent, IconButton, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Text from 'components/common/Text';
import SubHeadingNewCard from 'components/common/cards/SubHeadingNewCard';
import '../App.css';
import SideNewCards from 'components/common/cards/SideNewCards';
import { dashboardNewsApiAction } from 'stores/redux/apiSlices/DashboardNewsSlice/dashboardNewsApiSlice';
import { useLocation } from 'react-router-dom';
import { appConstants } from 'helpers/constants/appConstants';
import '../components/common/cards/NewsCard.css';
import DetailNewsIconBox from 'components/DetailNews/DetailNewsIconBox';
import parse from 'html-react-parser';
import CircularProgress from '@mui/material/CircularProgress';
import { openAdWhatsApp } from 'helpers/ads';
import resolveImageUrl from 'helpers/resolveImageUrl';

function slugify(text) {
  return String(text || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function hashString(input) {
  const str = String(input || '');
  let hash = 5381;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}

function getInfographicKey(post) {
  const explicit = post?.id ?? post?.post_id ?? post?.postId ?? post?.slug;
  if (explicit !== undefined && explicit !== null && String(explicit).trim()) return String(explicit);

  const title = post?.title ?? post?.heading ?? post?.name ?? '';
  const description = post?.description ?? post?.desc ?? '';
  const imageRaw = post?.image ?? post?.img ?? post?.image_url ?? '';
  const slug = slugify(title) || 'post';
  const hash = hashString(`${title}|${description}|${imageRaw}`);
  return `${slug}-${hash}`;
}

function extractIntroCandidate(record) {
  if (!record || typeof record !== 'object') return '';

  const direct =
    record.introduction ??
    record.intro ??
    record.Intro ??
    record.Introduction ??
    record.news_intro ??
    record.news_introduction ??
    '';

  const directNormalized = String(direct ?? '').trim();
  if (directNormalized) return directNormalized;

  for (const [key, value] of Object.entries(record)) {
    if (!/intro/i.test(key)) continue;
    const normalized = String(value ?? '').trim();
    if (normalized) return normalized;
  }

  return '';
}

function normalizeHtmlString(value) {
  return String(value ?? '').replace(/\u00a0/g, ' ').trim();
}

function extractLeadingParagraphHtml(html) {
  const normalized = normalizeHtmlString(html);
  if (!normalized) return '';

  const paragraphMatch = normalized.match(/<p\b[^>]*>[\s\S]*?<\/p>/i);
  if (paragraphMatch?.[0]) return paragraphMatch[0].trim();

  const breakMatch = normalized.match(/^[\s\S]*?(<br\s*\/?>|\n|\r)/i);
  if (breakMatch?.[0]) return breakMatch[0].trim();

  return '';
}

function stripLeadingParagraphHtml(html) {
  const normalized = normalizeHtmlString(html);
  if (!normalized) return '';

  const paragraphMatch = normalized.match(/<p\b[^>]*>[\s\S]*?<\/p>/i);
  if (paragraphMatch?.[0]) return normalized.slice(paragraphMatch[0].length).trim();

  const breakMatch = normalized.match(/^[\s\S]*?(<br\s*\/?>|\n|\r)/i);
  if (breakMatch?.[0]) return normalized.slice(breakMatch[0].length).trim();

  return normalized;
}

export default function DetailsContainer() {
  const wrapperRef = useRef(null);
  const url = window.location.href;

  const [openImageModal, setOpenImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const handleImageClick = (img) => {
    setSelectedImage(img);
    setOpenImageModal(true);
  };

  const handleCloseModal = () => {
    setOpenImageModal(false);
  };

  // Use `pathname` so query/hash (e.g. `?utm=...` or `#...`) doesn't break backend lookups.
  let path = '';
  try {
    path = new URL(url).pathname.replace(/^\/news\/details\//, '');
  } catch {
    // Fallback for unexpected URL formats.
    path = url.replace(/^https?:\/\/[^/]+\/news\/details\//, '');
  }

  // Split the remaining path to extract parts
  const parts = path.split('/');

  // Extract the category and remaining URL
  const subcategory = decodeURIComponent(parts[0] || '').trim();
  const remainingUrl = decodeURIComponent(parts.slice(1).join('/')).trim();
  const isInfographics = subcategory === 'infographics';

  const imageUrl = appConstants.BACKEND_IMAGE_URL;

  const [isExpanded, setIsExpanded] = useState(true);

  const location = useLocation();

  const [loading, setLoading] = useState(true);

  const { id, infographicPost } = location.state || {};

  const { data: trendingNews } = dashboardNewsApiAction.getDashboardNews();

  const { data: infographicsPostsApi } = dashboardNewsApiAction.getPosts();

  const infographicsPosts = useMemo(() => {
    const candidate =
      infographicsPostsApi?.posts ??
      infographicsPostsApi?.data ??
      infographicsPostsApi?.result ??
      infographicsPostsApi?.reviews ??
      infographicsPostsApi?.rows ??
      infographicsPostsApi?.post ??
      infographicsPostsApi;

    if (Array.isArray(candidate)) return candidate;
    if (candidate && typeof candidate === 'object') return [candidate];
    return [];
  }, [infographicsPostsApi]);

  const recentInfographics = useMemo(() => {
    if (!infographicsPosts.length) return [];
    const currentKey = isInfographics ? String(remainingUrl || '') : '';
    return infographicsPosts
      .filter((row) => {
        if (!currentKey) return true;
        return getInfographicKey(row) !== currentKey;
      })
      .slice(0, 4);
  }, [infographicsPosts, isInfographics, remainingUrl]);


  const resolvedInfographicPost = useMemo(() => {
    if (!isInfographics) return null;
    if (infographicPost) return infographicPost;
    const target = String(remainingUrl || '');
    if (!target) return null;
    const found = infographicsPosts.find((row) => getInfographicKey(row) === target);
    return found || null;
  }, [infographicPost, infographicsPosts, isInfographics, remainingUrl]);

  const infographicsHeaderNewsDataApi = useMemo(() => {
    if (!isInfographics || !resolvedInfographicPost) return null;
    const imageRaw =
      resolvedInfographicPost?.horizontal_image ??
      resolvedInfographicPost?.image ??
      resolvedInfographicPost?.img ??
      resolvedInfographicPost?.image_url ??
      '';
    return {
      news: [
        {
          id: id || getInfographicKey(resolvedInfographicPost),
          author: resolvedInfographicPost?.author,
          date: resolvedInfographicPost?.date,
          keywords: resolvedInfographicPost?.keywords ?? '',
          caption: resolvedInfographicPost?.caption,
          image_description: resolvedInfographicPost?.image_description,
          introduction: resolvedInfographicPost?.introduction ?? resolvedInfographicPost?.intro ?? '',
          video: resolvedInfographicPost?.video,
          category: resolvedInfographicPost?.category,
          news_description: [
            {
              title:
                resolvedInfographicPost?.title ??
                resolvedInfographicPost?.heading ??
                resolvedInfographicPost?.name ??
                'Post',
              description:
                resolvedInfographicPost?.description ??
                resolvedInfographicPost?.desc ??
                '',
              image: imageRaw,
              embed: resolvedInfographicPost?.embed ?? '',
            },
          ],
        },
      ],
    };
  }, [id, isInfographics, resolvedInfographicPost]);

  const { data: headerNewsDataApi } = dashboardNewsApiAction.getNewsById(
    {
      id,
      sub_category: subcategory.replace(/-/g, ' '),
      url: remainingUrl,
    },
    { skip: isInfographics }
  );

  const effectiveHeaderNewsDataApi = isInfographics
    ? infographicsHeaderNewsDataApi
    : headerNewsDataApi;

  const activeNews = effectiveHeaderNewsDataApi?.news?.[0];
  const activeDesc0 = activeNews?.news_description?.[0];
  const activeImageRaw = activeDesc0?.image ?? '';
  const primaryImageSrc = isInfographics
    ? resolveImageUrl(activeImageRaw)
    : `${imageUrl}${activeImageRaw}`;
  const fullImageSrc = isInfographics
    ? resolveImageUrl(resolvedInfographicPost?.image ?? '')
    : primaryImageSrc;
  const shareImageUrl = isInfographics
    ? primaryImageSrc
    : `${String(imageUrl || '').trim()}${encodeURIComponent(String(activeImageRaw || '').trim())}`;


  const { data: dashboardNewsDataApi } = dashboardNewsApiAction.getDashboardNews(
    {
      category: headerNewsDataApi?.news?.[0]?.category,
    },
    { skip: isInfographics || !headerNewsDataApi?.news?.[0]?.category }
  );

  const toggleReadMore = () => {
    setIsExpanded(true);
  };

  useEffect(() => {
    setIsExpanded(true);
    window.scroll(0, 0);

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, [id]);


  useEffect(() => {
    const wrapper = wrapperRef.current;
   if(headerNewsDataApi){

    const blockquote = wrapper?.querySelector("blockquote");

    if (blockquote) {
      const width = blockquote.getAttribute("width");
      const height = blockquote.getAttribute("height");

      if (width && height) {
        const aspectRatio = (height / width) * 100;
        wrapper.style.paddingTop = `${aspectRatio}%`;
      }
    }}
  }, [headerNewsDataApi]);
  //  useEffect(() => {
  //   const loadScript = (src) => {
      
  //       const script = document.createElement("script");
  //       script.src = src;
  //       script.async = true;
      
  //       document.body.appendChild(script);
     
  //   };

  //   // Load Instagram, Facebook, and Twitter scripts
  //   loadScript("https://www.instagram.com/embed.js", "instagram-embed-script");
  //   loadScript(
  //     "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v16.0",
  //     "facebook-embed-script"
  //   );
  //   loadScript("https://platform.twitter.com/widgets.js", "twitter-embed-script");
  // }, []);

  const formattedDate = activeNews?.date
    ? new Date(activeNews?.date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    : '';

  const keywords = String(activeNews?.keywords || '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

  const introHtml = useMemo(() => {
    return extractIntroCandidate(activeNews) || extractIntroCandidate(activeDesc0);
  }, [activeDesc0, activeNews]);

  // Fallback: if backend doesn't return a separate intro field, treat the first paragraph
  // of the main description as intro, so it can appear above the primary image.
  const derivedIntroHtml = useMemo(() => {
    if (introHtml || isInfographics) return '';
    const fromDescription = extractLeadingParagraphHtml(activeDesc0?.description);
    const normalized = normalizeHtmlString(fromDescription);
    if (!normalized) return '';
    if (normalized.length > 1200) return '';
    return normalized;
  }, [activeDesc0?.description, introHtml, isInfographics]);

  const introToRender = introHtml || derivedIntroHtml;

  const bodyDescriptionHtml = useMemo(() => {
    const normalized = normalizeHtmlString(activeDesc0?.description);
    if (!normalized) return ' ';
    if (!derivedIntroHtml) return normalized;
    const remainder = stripLeadingParagraphHtml(normalized);
    return remainder || ' ';
  }, [activeDesc0?.description, derivedIntroHtml]);
  useEffect(() => {
    const loadScript = (src, id, callback) => {
      if (document.getElementById(id)) {
        if (callback) callback();
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.id = id;
      script.async = true;
      script.onload = callback;
      document.body.appendChild(script);
    };
  
    // Load scripts
    loadScript(
      "https://www.instagram.com/embed.js",
      "instagram-embed-script",
      () => {
        if (window.instgrm) {
          setTimeout(() => {
            window.instgrm.Embeds.process();
          }, 1000);
        }
      }
    );
  
    loadScript(
      "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v16.0",
      "facebook-embed-script",
      () => {
        if (window.FB && window.FB.XFBML) {
          setTimeout(() => {
            window.FB.XFBML.parse();
          }, 1000);
        }
      }
    );
  
    loadScript(
      "https://platform.twitter.com/widgets.js",
      "twitter-embed-script",
      () => {
        if (window.twttr && window.twttr.widgets) {
          setTimeout(() => {
            window.twttr.widgets.load();
          }, 1000);
        }
      }
    );
  }, []);
  
  return (
    <>
      {loading ? (
        <Box
          sx={{
            height: '40vh',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Box
              className="MobileViewRemove"
              sx={{
                width: '180px',
                height: '37.5rem',
                background: '#0d0b52',
                position: 'sticky',
                top: 0,
              }}
            >
              <img
                onClick={() =>
                  openAdWhatsApp()
                }
                style={{cursor:'pointer'}}
                className="advertise_img"
                src="/Assets/ads/leftSideImage.jpg"
              />
            </Box>
            <Box
              sx={{
                // padding: '1rem',
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
               
              }}
              className="mobileViewDetails"
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  boxSizing: 'border-box',
                  paddingRight: { xs: 0, md: '1.5rem' },
                }}
                className="DetailsContainer"
              >
                <Text
                  sx={{
                    fontWeight: '700',
                    marginTop: '1rem',
                    fontSize: '1.5rem',
                  }}
                  text={activeDesc0?.title}
                />

                <Box
                  sx={{
                    display: 'flex',
                    gap: '10px',
                  }}
                >
                  {(!isInfographics || activeNews?.author) && (
                    <Text
                      sx={{ fontWeight: 700, fontSize: '0.7rem',color: '#808080', }}
                      text={`By : ${activeNews?.author ?? 'N/A'}`}
                    />
                  )}
                  <Text
                    sx={{ fontWeight: 700, fontSize: '0.7rem',color: '#808080', }}
                    text={formattedDate}
                  />
                </Box>
                <DetailNewsIconBox
                  description={
                    activeDesc0?.description
                  }
                  imageUrl={shareImageUrl}
                  title={activeDesc0?.title}
                />

                {introToRender && (
                  <Text
                    className="news_desc"
                    sx={{
                      color: '#565656',
                      display: 'block',
                      marginTop: '0.5rem',
                    }}
                    text={parse(introToRender)}
                  />
                )}

                {activeNews?.video ? (
                  <iframe
                    width="100%"
                    height="400px"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    src={activeNews?.video}
                  ></iframe>
                ) : (
                  activeDesc0?.image && (
                    <Box sx={{ position: 'relative', width: '100%' }}>
                      {isInfographics ? (
                        <Box sx={{ position: 'relative', width: '100%', display: 'block' }}>
                          <img
                            src={primaryImageSrc}
                            alt="News"
                            onClick={() => handleImageClick(fullImageSrc)}
                            style={{ height: 'auto', width: '100%', maxHeight: '500px', cursor: 'zoom-in', display: 'block' }}
                          />
                          <Button
                            size="small"
                            variant="contained"
                            onClick={() => handleImageClick(fullImageSrc)}
                            sx={{
                              position: 'absolute',
                              bottom: { xs: 4, md: 8 },
                              right: { xs: 4, md: 0 },
                              textTransform: 'none',
                              backgroundColor: 'rgba(13, 11, 82, 0.7)',
                              color: '#fff',
                              fontWeight: '600',
                              fontSize: '0.65rem',
                              padding: '4px 5px',
                              minWidth: 'auto',
                              '&:hover': {
                                backgroundColor: 'rgba(13, 11, 82, 0.9)',
                              },
                            }}
                          >
                            View Full Image
                          </Button>
                        </Box>
                      ) : (
                        <img
                          src={primaryImageSrc}
                          alt="News"
                          onClick={() => handleImageClick(primaryImageSrc)}
                          style={{ height: 'auto', width: '100%', cursor: 'zoom-in', display: 'block' }}
                        />
                      )}
                      {/* {isInfographics && (
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => handleImageClick(primaryImageSrc)}
                          sx={{
                            position: 'absolute',
                            bottom: 8,
                            right: 8,
                            textTransform: 'none',
                            backgroundColor: 'rgba(13, 11, 82, 0.7)',
                            color: '#fff',
                            fontWeight: '600',
                            fontSize: '0.65rem',
                            padding: '4px 8px',
                            minWidth: 'auto',
                            '&:hover': {
                              backgroundColor: 'rgba(13, 11, 82, 0.9)',
                            },
                          }}
                        >
                          View Full Image
                        </Button>
                      )} */}
                    </Box>
                  )
                )}



                  <Box sx={{ display: 'flex'}}>
                    {/* <Text
                          className="news_desc"
                          sx={{
                            color: '#000',
                            fontSize:'0.7rem'
                          }}
                          text={'Image title :'}
                          /> */}
                    <Text
                      className="news_desc"
                      sx={{
                        color: '#141313',
                        display: 'block',
                        fontSize: '0.7rem',
                        paddingRight: '0.5rem',
                        paddingbottom: '0.5rem',
                        paddingTop: '0.5rem',
                      }}
                      text={parse(activeNews?.caption ?? ' ')}
                    />
                  </Box>
                  <Divider
  sx={{
    margin: '0.5rem 0',
    backgroundColor: '#e2dbdb',
    height: '1px',
  }}
/>
                  <Text
                    className="news_desc"
                    sx={{
                      color: '#565656',
                      display: 'block',
                      marginTop: '1rem',
                     
                      
                    }}
                    text={parse(
                      activeNews?.image_description ?? ' '
                    )}
                  />
                <Box
                  sx={{
                    overflowY: 'hidden',
                    height: isExpanded ? 'fit-content' : '125px',
                  }}
                >
                  <Text
                    className="news_desc"
                    component="div"
                    sx={{
                      color: '#565656',
                      whiteSpace: 'pre-wrap',
                      display: (isInfographics || isExpanded) ? 'block' : '-webkit-box',
                      WebkitLineClamp: (isInfographics || isExpanded) ? 'none' : 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: (isInfographics || isExpanded) ? 'visible' : 'hidden',
                      textOverflow: (isInfographics || isExpanded) ? 'unset' : 'ellipsis',
                      '& p': {
                        marginBottom: '1rem',
                        marginTop: '0.5rem',
                        lineHeight: '1.6',
                      },
                      '& h1, & h2, & h3, & h4, & h5, & h6': {
                        marginTop: '1.5rem',
                        marginBottom: '0.75rem',
                      },
                      maskImage: (!isExpanded && !isInfographics)
                        ? 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.3))'
                        : 'none',
                      WebkitMaskImage: (!isExpanded && !isInfographics)
                        ? 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.3))'
                        : 'none',
                    }}
                    text={parse(
                      bodyDescriptionHtml
                    )}
                  />
                  {!isExpanded && (
                    <div
                      className="read-more-container"
                      style={{ height: '100%' }}
                    >
                      <span
                        className="read-more-button"
                        onClick={toggleReadMore}
                      >
                        और देखें
                        {/* <span className="arrow-icon">→</span> */}
                      </span>
                    </div>
                  )}

                  {/* <img
              src={`${imageUrl}${headerNewsDataApi?.news[0]?.news_description[0]?.image}`}
              style={{ height: '400px', width: '100%' }}
            /> */}

                  {/* <DetailNewsIconBox /> */}
                  {/* <div dangerouslySetInnerHTML={{ __html: parse(headerNewsDataApi?.news[0]?.news_description[1]
    ?.description?.replace(/<\/?p>/g, '') ?? '') ?? "" }} /> */}
      <Box
                            sx={{ display: 'flex', justifyContent: 'center' }}
                          >
    <Box className="embed-wrapper" ref={wrapperRef}>
      <div  className="embed-content"
                                dangerouslySetInnerHTML={{
                                  __html: activeDesc0?.embed ?? '',
                                }}
                                ></div>
                                </Box>
                                </Box>
                  {effectiveHeaderNewsDataApi?.news?.[0]?.news_description?.map(
                    (val, index) =>
                      index > 0 && (
                        <React.Fragment key={index}>
                          <Text
                            sx={{
                              fontWeight: '600',
                              marginTop: '0.5rem',
                              fontSize: '18px',
                              marginBottom: '5px',
                            }}
                            text={val?.title}
                          />

                          <Text
                            className="news_desc"
                            sx={{
                              marginTop: '2px',
                              color: '#565656',
                              display: '-webkit-box',
                              WebkitLineClamp: isExpanded ? 'none' : 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: isExpanded ? 'visible' : 'hidden',
                              textOverflow: isExpanded ? 'unset' : 'ellipsis',
                            }}
                            text={parse(val?.description ?? ' ')}
                          />

                          {val?.image && (
                            <Box sx={{ position: 'relative', width: '100%', mb: 2 }}>
                              <img
                                src={
                                  isInfographics
                                    ? resolveImageUrl(val?.image)
                                    : `${imageUrl}${val?.image}`
                                }
                                onClick={() => handleImageClick(isInfographics ? resolveImageUrl(val?.image) : `${imageUrl}${val?.image}`)}
                                style={{
                                  height: 'auto',
                                  width: '100%',
                                  cursor: 'zoom-in',
                                  display: 'block',
                                }}
                              />
                              <Button
                                size="small"
                                variant="contained"
                                onClick={() => handleImageClick(isInfographics ? resolveImageUrl(val?.image) : `${imageUrl}${val?.image}`)}
                                sx={{
                                  position: 'absolute',
                                  bottom: 8,
                                  right: 8,
                                  textTransform: 'none',
                                  backgroundColor: 'rgba(13, 11, 82, 0.7)',
                                  color: '#fff',
                                  fontWeight: '600',
                                  fontSize: '0.65rem',
                                  padding: '4px 8px',
                                  minWidth: 'auto',
                                  '&:hover': {
                                    backgroundColor: 'rgba(13, 11, 82, 0.9)',
                                  },
                                }}
                              >
                                View Full Image
                              </Button>
                            </Box>
                          )}
                          <Box
                            sx={{ display: 'flex', justifyContent: 'center'}}
                          >
                            <Box className="categoriesContainer">
                              {/* {parse(`${val?.embed ?? ''}`)} */}
                            <Box className="embed-wrapper" ref={wrapperRef}>
                              <div className="embed-content"
                                dangerouslySetInnerHTML={{
                                  __html: val?.embed ?? '',
                                }}
                              ></div>
                            </Box>
                            </Box>
                          </Box>
                        </React.Fragment>
                      )
                  )}
                  
                  <Box
                    className="keywords"
                    sx={{ display: 'flex', gap: '6px',marginTop:'1rem', flexWrap: 'wrap' }}
                  >
                    <Text
                      className="news_desc "
                      sx={{
                        display: 'block',
                        color: '#000',
                        minWidth: '90px',
                        marginTop: '0.3rem',
                      }}
                      text={'Keywords : '}
                    />
                    <Box
                      sx={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}
                    >
                      {keywords?.map((val, index) => (
                        <Text
                          key={`${val}-${index}`}
                          className="news_desc"
                          sx={{
                            color: '#565656',
                            display: 'block',
                            border: '1px solid #565656',
                            padding: '0.4rem 0.8rem',
                            borderRadius: '24px',
                            fontSize: '12px',
                            cursor: 'pointer',
                          }}
                          text={val}
                        />
                      ))}
                    </Box>
                  </Box>
                  <Divider sx={{ margin: '1rem 0' }} />
                </Box>
                {/* <Box
            sx={{
              width: '100%',
              height: '130px',
              background: '#f7f7f7',
              marginBottom: '1rem',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box>
              <Text
                sx={{ color: '#565656', marginBottom: '5px', fontSize: '10px' }}
                text={'-Advertisement-'}
              />
              <Box sx={{ maxWidth: '650px', height: '80px' }}>
                <img
                  style={{ width: '100%', height: '100%' }}
                  src="/advertise.jpg"
                />
              </Box>
            </Box>
          </Box> */}
          {/* <Divider
  sx={{
    margin: '0.5rem 0',
    backgroundColor: '#a69d9d',
    height: '1px',
  }}
/> */}
          
                {!isInfographics && (
                  <Box>
                    <Text text={'Related News'} sx={{ fontWeight: '700' }} />
                    <Box
                      className="categoriesContainer relatedNews"
                      sx={{ marginTop: '1rem' }}
                    >
                      {dashboardNewsDataApi?.reviews?.slice(0, 6).map(
                        (val) =>
                          activeNews?.id !== val.id && (
                            <Box
                              className="categoriesSection"
                              sx={{ marginTop: '1rem', padding: 0 }}
                              key={val.id}
                            >
                              <SubHeadingNewCard data={val} />
                              <Divider
                                className="MobileViewRemove"
                                sx={{ margin: '0.1rem' }}
                              />
                            </Box>
                          )
                      )}
                    </Box>
                  </Box>
                )}

                {recentInfographics.length ? (
                  <Box sx={{ marginTop: '0.5rem' }}>
                    <Text text={'Latest Infographics'} sx={{ fontWeight: 700 }} />
                    <Box
                      className="categoriesContainer relatedNews"
                      sx={{ marginTop: '1rem' }}
                    >
                      {recentInfographics.map((post) => {
                        const key = String(getInfographicKey(post) ?? '');
                        const horizontalImage =
                          post?.horizontal_image ??
                          post?.horizontalImage ??
                          post?.horizontal_img ??
                          post?.horizontalImg ??
                          post?.horizontal_image_url ??
                          post?.horizontalImageUrl ??
                          post?.horizontal_image_path ??
                          post?.horizontalImagePath ??
                          '';
                        const adapted = {
                          id: key,
                          sub_category: 'infographics',
                          url: key,
                          date: post?.date ?? post?.created_at ?? post?.createdAt ?? '',
                          video: post?.video,
                          news_description: [
                            {
                              title:
                                post?.title ?? post?.heading ?? post?.name ?? 'Infographic',
                              description: post?.description ?? post?.desc ?? '',
                              image:
                                horizontalImage ||
                                post?.image ||
                                post?.img ||
                                post?.image_url ||
                                '',
                            },
                          ],
                        };

                        return (
                          <Box
                            className="categoriesSection"
                            sx={{ marginTop: '1rem', padding: 0 }}
                            key={key}
                          >
                            <SubHeadingNewCard data={adapted} />
                            <Divider
                              className="MobileViewRemove"
                              sx={{ margin: '1rem' }}
                            />
                          </Box>
                        );
                      })}
                    </Box>
                  </Box>
                ) : null}

              </Box>
              
              
              <Box sx={{ width: { xs: 'auto', md: '30%' } }}>
                <Box
                  sx={{
                    margin: '2rem 0',
                    position: 'relative',
                    height: { xs: 'auto', md: '268px' },
                    width: { xs: '105%', md: '300px' },
                    left: { xs: -10, md: 0 },
                    background: '#f7f7f7',
                    display: 'flex',
                    justifyContent: 'center',
                    outline: '7px solid #f7f7f7',
                    paddingTop: '18px',
                  }}
                >
                  <img
                    style={{ height: 'auto', width: '300px',cursor:'pointer' }}
                    onClick={() =>
                      openAdWhatsApp()
                    }
                    className="advertise_img"
                    src="/Assets/ads/shilp-ad-300x250.jpg"
                  />
                </Box>
                <Box
                  className="sideNewCardsWidth trendingNewsWidthmobile"
                  sx={{ position: 'sticky', top: '1rem' }}
                >
                  <Text
                    text={'Trending News'}
                    sx={{ fontWeight: 700, margin: '1rem 0rem' }}
                  />

                  {trendingNews?.reviews?.slice(0, 5).map(
                    (val) =>
                      activeNews?.id !== val.id && (
                        <Box sx={{ marginTop: '1rem' }} key={val.id}>
                          <SideNewCards data={val} />
                        </Box>
                      )
                  )}
                  
                  <Box
                    sx={{
                      margin: '2rem 0',
                      position: 'relative',
                      height: { xs: 'auto', md: '268px' },
                      width: { xs: '105%', md: '300px' },
                      display: 'flex',
                      justifyContent: 'center',
                      left: { xs: -10, md: 0 },
                      background: '#f7f7f7',
                      outline: '7px solid #f7f7f7',
                      paddingTop: '18px',
                    }}
                  >
                    <img
                      style={{ height: 'auto', width: '300px',cursor:'pointer' }}
                      onClick={() =>
                        openAdWhatsApp()
                      }
                      className="advertise_img"
                      src="/Assets/ads/secondAd.jpg"
                    />
                  </Box>
                  <Text
                    text={'Latest News'}
                    sx={{ fontWeight: 700, margin: '1rem 0rem' }}
                  />

                  {trendingNews?.reviews?.slice(5, 11).map(
                    (val) =>
                      activeNews?.id !== val.id && (
                        <Box sx={{ marginTop: '1rem' }} key={val.id}>
                          <SideNewCards data={val} />
                        </Box>
                      )
                  )}
                </Box>
              </Box>
            </Box>
            
            <Box
              className="MobileViewRemove"
              sx={{
                width: '180px',
                height: '37.5rem',
                background: '#0d0b52',
                position: 'sticky',
                top: 0,
              }}
            >
              <img
                onClick={() =>
                  openAdWhatsApp()
                }
                className="advertise_img"
                style={{cursor:'pointer'}}
                src="/Assets/ads/rightSideImage.jpg"
              />
            </Box>
          </Box>
          <Dialog
            open={openImageModal}
            onClose={handleCloseModal}
            maxWidth="lg"
            PaperProps={{
              sx: {
                background: 'transparent',
                boxShadow: 'none',
                overflow: 'hidden',
              },
            }}
          >
            <IconButton
              onClick={handleCloseModal}
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                color: '#fff',
                backgroundColor: 'rgba(0,0,0,0.5)',
                '&:hover': {
                  backgroundColor: 'rgba(0,0,0,0.7)',
                },
                zIndex: 1,
              }}
            >
              <CloseIcon />
            </IconButton>
            <DialogContent sx={{ p: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <img
                src={selectedImage}
                alt="Expanded News"
                style={{
                  maxWidth: '100%',
                  maxHeight: '90vh',
                  objectFit: 'contain',
                }}
              />
            </DialogContent>
          </Dialog>
        </>
      )}
    </>
  );
}
