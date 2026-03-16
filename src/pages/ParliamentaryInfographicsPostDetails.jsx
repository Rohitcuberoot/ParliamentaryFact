import { Box, Container, Paper } from '@mui/material';
import Text from 'components/common/Text';
import resolveImageUrl from 'helpers/resolveImageUrl';
import { useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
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

function normalizePost(post) {
  if (!post || typeof post !== 'object') return null;
  const imageRaw = post?.image ?? post?.img ?? post?.image_url;
  return {
    raw: post,
    key: String(getPostKey(post) ?? ''),
    title: post?.title ?? post?.heading ?? post?.name ?? 'Post',
    description: post?.description ?? post?.desc ?? '',
    imageUrl: resolveImageUrl(imageRaw),
  };
}

export default function ParliamentaryInfographicsPostDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { postId } = useParams();

  const { data: postsApi, isLoading } = dashboardNewsApiAction.getPosts();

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

  const postFromState = normalizePost(location?.state?.post ?? null);

  const normalizedPost = useMemo(() => {
    const target = String(postId || '');
    if (!target) return postFromState;

    const found = posts.find((row) => {
      const normalized = normalizePost(row);
      if (!normalized?.key) return false;
      return normalized.key === target;
    });

    return normalizePost(found) || postFromState;
  }, [postFromState, postId, posts]);

  return (
    <Box sx={{ background: '#f1f2f3', minHeight: '100%' }}>
      <Container sx={{ padding: { xs: '1rem', md: '1.5rem' } }}>
        <Text
          text={'← Back'}
          onClick={() => navigate(-1)}
          sx={{
            display: 'inline-block',
            cursor: 'pointer',
            color: '#0d0b52',
            fontWeight: 800,
            marginBottom: '0.75rem',
          }}
        />

        {isLoading && !normalizedPost ? (
          <Text text={'Loading...'} sx={{ color: '#767676' }} />
        ) : !normalizedPost ? (
          <Text text={'Post not found.'} sx={{ color: '#767676' }} />
        ) : (
          <Paper
            elevation={0}
            sx={{
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1px solid #e6e6e6',
              background: '#fff',
            }}
          >
            {normalizedPost.imageUrl ? (
              <Box
                sx={{
                  width: '100%',
                  height: { xs: 260, sm: 320, md: 420 },
                  background: '#f1f2f3',
                  overflow: 'hidden',
                }}
              >
                <Box
                  component="img"
                  alt={normalizedPost.title}
                  src={normalizedPost.imageUrl}
                  onClick={() =>
                    window.open(
                      normalizedPost.imageUrl,
                      '_blank',
                      'noopener,noreferrer'
                    )
                  }
                  sx={{
                    width: '100%',
                    height: '100%',
                    display: 'block',
                    cursor: 'pointer',
                    objectFit: 'cover',
                    objectPosition: 'center',
                  }}
                />
              </Box>
            ) : (
              <Box
                sx={{
                  width: '100%',
                  height: { xs: 240, md: 360 },
                  background: '#f1f2f3',
                }}
              />
            )}

            <Box sx={{ padding: { xs: '1rem', md: '1.2rem' } }}>
              <Text
                text={normalizedPost.title}
                sx={{
                  fontSize: { xs: '1.05rem', md: '1.3rem' },
                  fontWeight: 900,
                  color: '#0d0b52',
                }}
              />

              {normalizedPost.description ? (
                <Text
                  text={normalizedPost.description}
                  sx={{
                    marginTop: '0.6rem',
                    fontSize: '0.95rem',
                    color: '#666',
                    whiteSpace: 'pre-wrap',
                  }}
                />
              ) : null}
            </Box>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
