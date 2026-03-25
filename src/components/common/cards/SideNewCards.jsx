import { Box } from '@mui/material';
import Text from '../Text';
import { useNavigate } from 'react-router-dom';
import { appConstants } from 'helpers/constants/appConstants';
import resolveImageUrl from 'helpers/resolveImageUrl';

export default function SideNewCards({ data }) {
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
    <Box sx={{ display: 'flex', gap: '1rem', marginRight: '6px',cursor:'pointer' }}  onClick={() => navigate(`/news/details/${newsItem?.sub_category.toLowerCase().replace(/\s+/g, '-')}/${newsItem?.url} `,{state : {id:newsItem?.id}})}
>
      <Box>
        {/* <img 
          src={imageUrl + newsItem?.news_description[0]?.image}
          image={imageUrl + newsItem?.news_description[0]?.image}
          style={{ height: '80px', width: '100px' }}
        /> */}
               {newsItem?.video ? (
              <iframe
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                src={newsItem?.video}
                style={{ height: '80px', width: '100px' }}
              ></iframe>
            ) : newsItem?.news_description[0]?.image ? (
              <img
                src={imageSrc}
                alt="News"
                style={{ height: '80px', width: '100px',objectFit:'cover' }}
              />
            ) : null}
      </Box>
      <Box
        sx={{
          maxWidth: '500px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <Box>
          <Text
           onClick={() => navigate(`/news/details/${newsItem?.sub_category.toLowerCase().replace(/\s+/g, '-')}/${newsItem?.url} `,{state : {id:newsItem?.id}})}

            sx={{
              fontSize: {xs:'0.9rem',md:'0.8rem'},
              fontWeight: {xs:600,md:500},
              cursor: 'pointer',
              display: '-webkit-box',
              WebkitLineClamp: 3,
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
            text={newsItem ? (newsItem?.news_description[0]?.title ?? ' ') : ''  }
          />
          <Box
            sx={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'center',
              marginTop: '0.2rem',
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
