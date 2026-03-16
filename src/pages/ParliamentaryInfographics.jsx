import { Box, Container, Grid, Paper } from '@mui/material';
import Text from 'components/common/Text';
import resolveImageUrl from 'helpers/resolveImageUrl';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardNewsApiAction } from 'stores/redux/apiSlices/DashboardNewsSlice/dashboardNewsApiSlice';

function createSlug(text) {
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

function getPostKey(post) {
  const explicit = post?.id ?? post?.post_id ?? post?.postId ?? post?.slug;
  if (explicit !== undefined && explicit !== null && String(explicit).trim()) return String(explicit);

  const title = post?.title ?? post?.heading ?? post?.name ?? '';
  const description = post?.description ?? post?.desc ?? '';
  const imageRaw = post?.image ?? post?.img ?? post?.image_url ?? '';
  const slug = createSlug(title) || 'post';
  const hash = hashString(`${title}|${description}|${imageRaw}`);
  return `${slug}-${hash}`;
}

export default function ParliamentaryInfographics() {
  const navigate = useNavigate();
  const {
    data: postsApi,
    isLoading: isPostsLoading,
    isError: isPostsError,
    error: postsError,
    refetch: refetchPosts,
  } = dashboardNewsApiAction.getPosts();

  const openPostDetails = (post) => {
    const key = String(getPostKey(post) ?? '');
    if (!key) return;
    navigate(`/news/details/infographics/${encodeURIComponent(key)}`, {
      state: { id: key, infographicPost: post },
    });
  };

  const posts = useMemo(() => {
    const candidate =
      postsApi?.posts ??
      postsApi?.data ??
      postsApi?.result ??
      postsApi?.reviews ??
      postsApi?.rows ??
      postsApi?.post ??
      postsApi;

    if (Array.isArray(candidate)) return candidate;
    if (candidate && typeof candidate === 'object') return [candidate];
    return [];
  }, [postsApi]);

  const postsErrorText = useMemo(() => {
    if (!postsError) return '';
    if (typeof postsError === 'string') return postsError;

    const rawResponseText =
      typeof postsError?.data === 'string' ? postsError.data : '';
    const looksLikeHtml = /^\s*</.test(rawResponseText);

    if (postsError?.status === 'PARSING_ERROR' && looksLikeHtml) {
      return 'This URL is returning HTML (admin page/login), not JSON. Use a JSON API endpoint that returns posts rows (image, description, title).';
    }

    const status = postsError?.status ? `Status: ${postsError.status}` : '';
    const data =
      postsError?.data && typeof postsError.data !== 'string'
        ? `Response: ${JSON.stringify(postsError.data)}`
        : '';
    const err = postsError?.error ? `Error: ${postsError.error}` : '';

    return [status, err, data].filter(Boolean).join(' | ');
  }, [postsError]);

  return (
    <Box sx={{ background: '#f1f2f3', minHeight: '100%' }}>
      <Container sx={{ padding: { xs: '1rem', md: '1.5rem' } }}>
        <Box
          sx={{
            background: '#fff',
            borderRadius: '12px',
            padding: { xs: '1rem', md: '1.5rem' },
            boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
          }}
        >
          {/* <Text
            text={'Parliamentary Infographics'}
            sx={{ fontSize: { xs: '1.1rem', md: '1.4rem' }, fontWeight: 800 }}
          />
          <Text
            text={
              'Quick access to Parliament Session, Parliamentarian News, Assembly News, MLA News, Historical, PIO Parliamentarian, and Newsletter.'
            }
            sx={{ marginTop: '0.4rem', color: '#666', fontSize: '0.9rem' }}
          /> */}

          {/* <Box sx={{ marginTop: '0.8rem', borderBottom: '1px solid #e6e6e6' }} />
          <div style={{ height: '1rem' }} />

          <Text
            text={'Posts'}
            sx={{ fontSize: '1.05rem', fontWeight: 800, color: '#0d0b52' }}
          />
          <Text
            text={'Latest posts (image, title, description).'}
            sx={{ marginTop: '0.25rem', color: '#666', fontSize: '0.85rem' }}
          />
          {import.meta.env.DEV ? (
            <Text
              text={`Posts URL: ${
                /^https?:\/\//i.test(effectivePostsEndpoint)
                  ? effectivePostsEndpoint
                  : `${appConstants.apiBaseURL}${effectivePostsEndpoint}`
              }`}
              sx={{ marginTop: '0.25rem', color: '#999', fontSize: '0.75rem' }}
            />
          ) : null} */}

          <Box sx={{ marginTop: '0.8rem' }}>
            {isPostsLoading ? (
              <Text text={'Loading posts...'} sx={{ color: '#767676' }} />
            ) : isPostsError ? (
              <Box>
                <Text
                  text={'Failed to load posts.'}
                  sx={{ color: '#d32f2f', fontWeight: 800 }}
                />
                {postsErrorText ? (
                  <Text
                    text={postsErrorText}
                    sx={{ marginTop: '0.25rem', color: '#767676', fontSize: '0.85rem' }}
                  />
                ) : null}
                <Text
                  text={'Click to retry.'}
                  sx={{
                    marginTop: '0.35rem',
                    color: '#0d0b52',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    display: 'inline-block',
                    fontWeight: 700,
                  }}
                  onClick={() => refetchPosts()}
                />
              </Box>
            ) : posts.length ? (
              <Grid container spacing={2}>
                {posts.map((postsRow, idx) => (
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    md={4}
                    key={postsRow?.id ?? `${postsRow?.title ?? 'post'}-${idx}`}
                    sx={{ display: 'flex', justifyContent: 'center' }}
                  >
                    <Paper
                      elevation={0}
                      role="link"
                      tabIndex={0}
                      aria-label={`Open ${postsRow?.title ?? postsRow?.heading ?? postsRow?.name ?? 'post'}`}
                      onClick={() => openPostDetails(postsRow)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openPostDetails(postsRow);
                        }
                      }}
                      sx={{
                        borderRadius: '14px',
                        overflow: 'hidden',
                        border: '1px solid #e6e6e6',
                        background: '#fff',
                        width: { xs: '100%', sm: 360 },
                        maxWidth: '100%',
                        cursor: 'pointer',
                        transition: 'transform 0.15s ease, border-color 0.15s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          borderColor: '#f1807c',
                        },
                        '&:focus-visible': {
                          outline: '2px solid #f1807c',
                          outlineOffset: '2px',
                        },
                      }}
                    >
                      {resolveImageUrl(
                        postsRow?.image ?? postsRow?.img ?? postsRow?.image_url
                      ) ? (
                        <Box
                          component="img"
                          alt={'Post image'}
                          src={resolveImageUrl(
                            postsRow?.image ?? postsRow?.img ?? postsRow?.image_url
                          )}
                          sx={{
                            width: '100%',
                            height: { xs: 220, md: 260 },
                            display: 'block',
                            objectFit: 'cover',
                            objectPosition: 'center',
                            background: '#f1f2f3',
                          }}
                        />
                      ) : (
                        <Box
                          sx={{
                            width: '100%',
                            height: { xs: 220, md: 260 },
                            background: '#f1f2f3',
                          }}
                        />
                      )}

                      <Box sx={{ paddingY: '0.9rem', paddingX: 0 }}>
                        {postsRow?.title ?? postsRow?.heading ?? postsRow?.name ? (
                          <Text
                            text={postsRow?.title ?? postsRow?.heading ?? postsRow?.name}
                            sx={{
                              paddingX: '0.9rem',
                              fontSize: '0.95rem',
                              fontWeight: 800,
                              color: '#0d0b52',
                              marginBottom: '0.35rem',
                              display: '-webkit-box',
                              overflow: 'hidden',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                            }}
                          />
                        ) : null}
                        <Text
                          text={postsRow?.description ?? postsRow?.desc ?? ''}
                          sx={{
                            paddingX: '0.9rem',
                            fontSize: '0.85rem',
                            color: '#666',
                            display: '-webkit-box',
                            overflow: 'hidden',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                          }}
                        />
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Text text={'No posts found.'} sx={{ color: '#767676' }} />
            )}
          </Box>

          <Box sx={{ marginTop: '1.4rem', borderBottom: '1px solid #e6e6e6' }} />
        </Box>
      </Container>
    </Box>
  );
}
