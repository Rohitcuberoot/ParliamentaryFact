import { Box } from '@mui/material';
import Text from '../Text';
import { useNavigate } from 'react-router-dom';
import './NewsCard.css';
import parse from 'html-react-parser';
import { appConstants } from 'helpers/constants/appConstants';
import { openAdWhatsApp } from 'helpers/ads';
import resolveImageUrl from 'helpers/resolveImageUrl';

export default function HeadingNewCards({ data }) {
  const navigate = useNavigate();
  let newsItem;
  if (data) newsItem = data;

  const formattedDate = new Date(newsItem?.date).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const imageUrl = appConstants.BACKEND_IMAGE_URL;
  const imageRaw = newsItem?.news_description?.[0]?.image ?? '';
  const imageSrc =
    resolveImageUrl(imageRaw) || (imageRaw ? imageUrl + imageRaw : '');

  return (
    <>
      <Box
        sx={{
          background: '#f7f7f7',
          width: '100%',
          padding: '1rem',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: '1.5rem',
          alignItems: 'flex-start',
        }}
      >
        <Box
          className="headCard"
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: '1.5rem',
            flex: 1,
            alignItems: 'flex-start',
            cursor: 'pointer',
          }}
          onClick={() =>
            navigate(
              `/news/details/${newsItem?.sub_category
                ?.toLowerCase()
                .replace(/\s+/g, '-')}/${newsItem?.url}`,
              {
                state: { id: newsItem?.id },
              }
            )
          }
        >
          {/* IMAGE / VIDEO SECTION */}
          <Box
  className="vedio_news_box"
  sx={{
    flex: { md: '0 0 50%' },
    maxWidth: { md: '50%' },
    width: '100%',
    height: { xs: '200px', md: '250px' },
    overflow: 'hidden',
    borderRadius: '8px',
  }}
>
            {newsItem?.video ? (
              <iframe
                width="100%"
                height="100%"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                src={newsItem?.video}
                style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  borderRadius: '8px',
                }}
              ></iframe>
            ) : newsItem?.news_description[0]?.image ? (
              <div
                className="headingNewsCardImage"
                style={{
                  width: '100%',
                  height: '100%',
                }}
              >
                <img
                  src={imageSrc}
                  alt="News"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    borderRadius: '8px',
                  }}
                />
              </div>
            ) : null}
          </Box>

          {/* TEXT SECTION */}
          <Box
  sx={{
    flex: { md: '0 0 40%' },
    maxWidth: { md: '40%' },
    width: '100%',
    height: { md: '250px' },
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  }}
>
            <Box>
              <Text
                className="heading_title"
                onClick={() =>
                  navigate(
                    `/news/details/${newsItem?.sub_category
                      ?.toLowerCase()
                      .replace(/\s+/g, '-')}/${newsItem?.url}`,
                    {
                      state: { id: newsItem?.id },
                    }
                  )
                }
                text={
                  newsItem
                    ? newsItem?.news_description[0]?.title ?? ' '
                    : ''
                }
              />

              <Box
                sx={{
                  display: 'flex',
                  gap: '0.6rem',
                  alignItems: 'center',
                  marginTop: '8px',
                  flexWrap: 'wrap',
                }}
              >
                <Text
                  sx={{
                    background: '#0d0b52',
                    color: '#FFF',
                    padding: '0.2rem 0.6rem',
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    borderRadius: '4px',
                  }}
                  // text={newsItem?.sub_category}
                  text={
                    newsItem?.category_url ||
                    newsItem?.category_slug ||
                    newsItem?.category_code ||
                    newsItem?.category ||
                    newsItem?.sub_category
                  }
                ></Text>

                <Text
                  sx={{ fontWeight: 600, fontSize: '0.8rem' }}
                  text={newsItem?.city}
                ></Text>

                <Text
                  sx={{
                    textAlign: 'center',
                    color: '#767676',
                    fontSize: '0.75rem',
                  }}
                  text={formattedDate}
                ></Text>
              </Box>
            </Box>

            <Text
              className="news_desc"
              sx={{
                color: '#767676',
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: { xs: 3, md: 4 },
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                lineHeight: 1.5,
                fontSize: '0.9rem',
                marginTop: '0.5rem',
              }}
              text={
                newsItem
                  ? parse(newsItem?.news_description[0]?.description ?? ' ')
                  : ''
              }
            />
          </Box>
        </Box>

        {/* RIGHT SIDE ADVERTISEMENT */}
        <Box
          className="MobileViewRemove"
          sx={{
            width: '300px',
            flexShrink: 0,
            display: { xs: 'none', md: 'block' },
          }}
          >
            <img
            onClick={() => openAdWhatsApp()}
            className="advertise_img"
            src="/Assets/ads/shilp-ad-300x250.jpg"
            alt="advertise"
            style={{
              width: '100%',
              height: '250px',
              objectFit: 'cover',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          />
        </Box>
      </Box>
    </>
  );
}
