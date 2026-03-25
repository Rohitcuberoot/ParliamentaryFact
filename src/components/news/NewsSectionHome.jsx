import { Box } from '@mui/material';
import BigNewCards from 'components/common/cards/BigNewCards';
import BottomSubHeadingCards from 'components/common/cards/BottomSubHeadingCards';
import CenterBackgroudNewsCard from 'components/common/cards/CenterBackgroundNewsCard';
import SideNewCards from 'components/common/cards/SideNewCards';
import Text from 'components/common/Text';
import { dashboardNewsApiAction } from 'stores/redux/apiSlices/DashboardNewsSlice/dashboardNewsApiSlice';
import { useMemo } from 'react';

function NewsSectionHome() {
  const { data: dashboardNewsDataApi } =
    dashboardNewsApiAction.getDashboardNews({ limit: 30 });
  const { data: parliamentarianNews } = dashboardNewsApiAction.getDashboardNews(
    {
      category: 'Parliamentarian News',
    }
  );
  const { data: infographicsPostsApi } = dashboardNewsApiAction.getPosts();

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
    if (
      explicit !== undefined &&
      explicit !== null &&
      String(explicit).trim()
    )
      return String(explicit);

    const title = post?.title ?? post?.heading ?? post?.name ?? '';
    const description = post?.description ?? post?.desc ?? '';
    const imageRaw = post?.image ?? post?.img ?? post?.image_url ?? '';
    const slug = slugify(title) || 'post';
    const hash = hashString(`${title}|${description}|${imageRaw}`);
    return `${slug}-${hash}`;
  }

  const latestItems = useMemo(() => {
    const news = Array.isArray(dashboardNewsDataApi?.reviews)
      ? dashboardNewsDataApi.reviews
      : [];

    const candidate =
      infographicsPostsApi?.posts ??
      infographicsPostsApi?.data ??
      infographicsPostsApi?.result ??
      infographicsPostsApi?.reviews ??
      infographicsPostsApi?.rows ??
      infographicsPostsApi?.post ??
      infographicsPostsApi;

    const infographicsRaw = Array.isArray(candidate)
      ? candidate
      : candidate && typeof candidate === 'object'
        ? [candidate]
        : [];

    const infographics = infographicsRaw
      .map((post) => {
        const key = String(getInfographicKey(post) ?? '').trim();
        if (!key) return null;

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

        return {
          id: key,
          sub_category: 'Infographics',
          url: key,
          date: post?.date ?? post?.created_at ?? post?.createdAt ?? '',
          video: post?.video,
          category: post?.category ?? 'Infographics',
          news_description: [
            {
              title: post?.title ?? post?.heading ?? post?.name ?? 'Infographic',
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
      })
      .filter(Boolean);

    const merged = [...infographics, ...news];

    const seen = new Set();
    const deduped = merged.filter((item) => {
      const key = `${String(item?.sub_category || '').toLowerCase()}::${String(
        item?.url ?? item?.id ?? ''
      )}`;
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    const toMillis = (value) => {
      const ms = new Date(value || '').getTime();
      return Number.isFinite(ms) ? ms : 0;
    };

    return deduped
      .slice()
      .sort((a, b) => toMillis(b?.date) - toMillis(a?.date))
      .slice(0, 30);
  }, [dashboardNewsDataApi?.reviews, infographicsPostsApi]);

  return (
    <div>
      <Box className="homeNewsContainer" sx={{ padding: '1rem 1rem' }}>
        <Box className="homePageNewsBox1">
          <Box sx={{ display: 'flex', gap: '5px' }}>
            <Text
              text={'||'}
              sx={{ fontWeight: 500, margin: '0 0 1rem 0', color: 'red' }}
            ></Text>
            <Text
              text={'Latest news'}
              sx={{ fontWeight: 700, margin: '0 0 1rem 0' }}
            ></Text>
          </Box>
          <Box>
            <BigNewCards data={latestItems[0]} />
          </Box>
        </Box>

        <Box className="homePageNewsBox2">
          <Box
            className="mobile-three-card-section"
            sx={{ display: 'flex', gap: '1.5rem' }}
          >
            {latestItems?.slice(1, 3).map((data) => (
              <Box key={data.id}>
                <BottomSubHeadingCards data={data} />
              </Box>
            ))}
          </Box>
        </Box>

        <Box className="homePageNewsBox3">
          <Box sx={{ display: 'flex', gap: '5px' }}>
            <Text
              text={'||'}
              sx={{ fontWeight: 500, margin: '0 0 1rem 0', color: 'red' }}
            ></Text>
            <Text text={'Parliamentarian News'} sx={{ fontWeight: 700 }} />
          </Box>
          <Box className="SideNewCards">
            {parliamentarianNews?.reviews?.slice(0, 6).map((data) => (
              <Box key={data.id}>
                <SideNewCards data={data} />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </div>
  );
}

export default NewsSectionHome;
