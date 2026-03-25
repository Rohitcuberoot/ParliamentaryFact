import { Box } from '@mui/material';
import Text from '../Text';
import { useNavigate } from 'react-router-dom';
import './NewsCard.css';
import { appConstants } from 'helpers/constants/appConstants';
import resolveImageUrl from 'helpers/resolveImageUrl';

export default function BottomSubHeadingCards({ type, data }) {
  const navigate = useNavigate();

  let newsItem;
  if (data) newsItem = data;

  const imageUrl = appConstants.BACKEND_IMAGE_URL;
  const imageRaw = newsItem?.news_description?.[0]?.image ?? '';
  const imageSrc = resolveImageUrl(imageRaw) || (imageRaw ? imageUrl + imageRaw : '');

  const formattedDate = new Date(newsItem?.date).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <Box  onClick={() =>
      navigate(
        `/news/details/${newsItem?.sub_category.toLowerCase().replace(/\s+/g, '-')}/${newsItem?.url} `,
        {
          state: { id: newsItem?.id },
        }
      )
    } sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem',cursor:"pointer" }}>
      <Box className="Bottom_card_box">
        <img className='mobile-bottom-subheading-card'
          src={imageSrc}
          image={imageSrc}
          style={{ width: '100%',objectFit:'cover' }}
        />
      </Box>
      <Box
        sx={{
          maxWidth: '500px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <Text
            sx={{
              background: '#0d0b52',
              color: '#FFF',
              padding: '0.2rem 0.5rem',
              fontSize: '0.625rem',
              fontWeight: 500,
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
        </Box>
        <Box>
          <Text
            onClick={() =>
              navigate(
                `/news/details/${newsItem?.sub_category.toLowerCase().replace(/\s+/g, '-')}/${newsItem?.url} `,
                {
                  state: { id: newsItem?.id },
                }
              )
            }
            sx={{
              fontSize: '0.9rem',
              fontWeight: {xs:600,md:500},
              cursor: 'pointer',
              display: '-webkit-box',
              WebkitLineClamp: {xs:4,md:3},
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              position: 'relative',
              '&:hover': {
                color: '#da251d',
                '&::before': {
                  width: '100%',
                },
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '0%',
                height: '1px',
                backgroundColor: '#da251d',
                transition: 'width 0.4s ease-out',
              },
            }}
            text={newsItem ? newsItem?.news_description[0]?.title ?? ' ' : ''}
          />
          <Box
            sx={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'center',
              marginTop: '0.5rem',
            }}
          >
            <Text
              sx={{ textAlign: 'center', color: '#767676', fontSize: '0.7rem' }}
              text={formattedDate}
            ></Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
