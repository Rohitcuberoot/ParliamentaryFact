import { Box, Divider } from '@mui/material';
import Text from 'components/common/Text';
import CenterBackgroudNewsCard from 'components/common/cards/CenterBackgroundNewsCard';
import HeadingNewCards from 'components/common/cards/HeadingNewCards';
import SideNewCards from 'components/common/cards/SideNewCards';
import SubHeadingNewCard from 'components/common/cards/SubHeadingNewCard';
import '../App.css';
import { dashboardNewsApiAction } from 'stores/redux/apiSlices/DashboardNewsSlice/dashboardNewsApiSlice';
import { useParams } from 'react-router-dom';
import '../components/common/cards/NewsCard.css';
import { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress'; 
import { openAdWhatsApp } from 'helpers/ads';
// import DownloadAppSection from 'components/homePage/DownloadAppSection';

export default function CategoriesContainer() {
  const { id } = useParams();
  const url = window.location.href;
  const parts = url.split('/');
  let lastComponent = parts[parts.length - 1];
  let category = lastComponent.replace(/-/g, ' ');

  const { data: dashboardNewsDataApi } = dashboardNewsApiAction.getDashboardNews();

  const { data: headerNewsDataApi } = dashboardNewsApiAction.getDashboardNews({
    category: category,
  });

  const { data: topFiveNewsDataApi } = dashboardNewsApiAction.getTopFiveNews();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scroll(0, 0);
  }, [id]);

  useEffect(() => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 500);
  }, [category]);

  const categoryTopStories = (headerNewsDataApi?.reviews || []).slice(1);
  const categoryStoryIds = new Set(categoryTopStories.map((story) => story?.id));
  const dashboardFallbackStories = (dashboardNewsDataApi?.reviews || []).filter(
    (story) => !categoryStoryIds.has(story?.id)
  );
  const topStoriesList = [...categoryTopStories, ...dashboardFallbackStories].slice(0, 11);

  return (
    <>
    {/* <DownloadAppSection /> */}

      {loading ? (
        <Box sx={{height:'40vh',width:'100%',display:'flex',justifyContent:'center',alignItems:'center'}}>
        <CircularProgress/>
        </Box>
        ) : (
          <>
        <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          // padding: '0rem 1rem',
        }}
      >
        <Box
          className="MobileViewRemove"
          sx={{ width: '180px', height: '37.5rem', background: '#0d0b52',position:'sticky',top:0 }}
        >
           <img 
           style={{cursor:'pointer'}}
           onClick={() => openAdWhatsApp()}
           className="advertise_img" src="/Assets/ads/leftSideImage.jpg" />
        </Box>
        <Box sx={{ width: '100%' }}>
          <Box
  sx={{
    width: '100%',
    padding: 0,
    margin: 0,
  }}
>
  {headerNewsDataApi?.reviews?.slice(0, 1).map((data) => (
    <Box
      key={data.id}
      sx={{
        width: '100%',
        padding: 0,
        margin: 0,
      }}
    >
      <HeadingNewCards data={data} />
    </Box>
  ))}
</Box>
          <Box
            className="BigNewsCardContainer"
            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}
          >
            <Box className="categorieSubheadingCard">
            <Box sx={{display:'flex',gap:'5px',padding:{xs:'0 1rem',md:0}}}>
                <Text
                  text={'||'}
                  sx={{ fontWeight: 500, margin: '0 0 1rem 0',color:'red' }}
                ></Text>
              <Text
                text={'Top Stories'}
                // text={id}
                sx={{ fontWeight: 700, margin: '0 0 1rem 0rem' }}
              />
              </Box>
              <Box className="categoriesContainer">
              {topStoriesList.map((val, index) => (
                <Box className="topStoriesItem" key={val?.id || `top-story-${index}`}>
                <Box className="categoriesSection" >
                  <SubHeadingNewCard data={val} />
                </Box>
                  <Divider className='MobileViewRemove' sx={{ margin: '1rem' }} />
                  {index === 4 && (
                    <Box 
                      sx={{
                        width: '100%',
                        height: 'auto',
                        background: 'transparent',
                        marginBottom: '1rem',
                        textAlign: 'center',
                        display: {xs:'none',md:'flex'},
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Box>
                        <Text
                          sx={{
                            color: '#767676',
                            marginBottom: '5px',
                            fontSize: '10px',
                          }}
                          text={'-Advertisement-'}
                        />
                        <Box className="desktop-advertise" sx={{ maxWidth: '650px', height: '70px' }}>
                        <img 
                        onClick={() => openAdWhatsApp()}
                        style={{height:'100%',width:'100%',cursor:'pointer'}} className="advertise_img" src="/Assets/ads/728x90ad.jpg" />
                        </Box>
                        <Box className="mobile-advertise" sx={{ maxWidth: '650px', height: '50px' }}>
                        <img 
                        onClick={() => openAdWhatsApp()}
                        style={{height:'100%',width:'100%',cursor:'pointer'}} className="advertise_img" src="/Assets/ads/shilp-mobile-ad-300x50.jpg" />
                        </Box>
                      </Box>
                    </Box>
                  )}
                </Box>
              ))}
              </Box>
              {/* <Box sx={{ background: '#f7f7f7', padding: '1rem' }}>
              <Box sx={{display:'flex',gap:'5px'}}>
                <Text
                  text={'||'}
                  sx={{ fontWeight: 500, margin: '0.5rem 0rem 0rem 0rem',color:'red' }}
                ></Text>
                <Text
                  text={'Top News'}
                  sx={{ fontWeight: 700, margin: '0.5rem 0rem 0rem 0rem' }}
                />
                </Box>
                <Box
                  className="BigNewsCardContainer"
                  sx={{ display: 'flex', gap: '0.5rem' }}
                >
                  {topFiveNewsDataApi?.top_news?.slice(0, 3).map((data) => (
                    <Box key={data.id} sx={{ marginTop: '1rem' }}>
                      <CenterBackgroudNewsCard data={data} />
                    </Box>
                  ))}
                </Box>
              </Box> */}
            </Box>

            
           <Box className="categoriesSideCard" >
           <Box sx={{ position: 'sticky', top: '1rem', padding:'0 1rem' ,display:'flex',flexDirection:'column'}}>
           <Box sx={{display:'flex',gap:'5px'}}>
                <Text
                  text={'||'}
                  sx={{ fontWeight: 500, margin: '1rem 0',color:'red' }}
                ></Text>
              <Text
                text={'Trending News'}
                sx={{ fontWeight: 700, margin: '1rem 0rem' }}
              />
              </Box>
              {dashboardNewsDataApi?.reviews?.slice(0, 6).map((val) => (
                <Box sx={{ marginTop: '1rem' }}>
                  <SideNewCards data={val} />
                </Box>
              ))}
              <Box
            sx={{
              margin: '2rem 0',
                height:{xs:'auto',md:'268px'},
                width: {xs:'105%',md:'300px'},
                alignSelf:'center',
                background:'#f7f7f7',
                outline:'7px solid #f7f7f7',
                paddingTop:'18px',
                display:'flex',
                justifyContent:'center'
            }}
          >
              <img 
               onClick={() => openAdWhatsApp()}
            style={{width:'300px',height:'auto',cursor:'pointer'}}  className="advertise_img" src="/Assets/ads/secondAd.jpg" />
          </Box>
          <Box sx={{display:'flex',gap:'5px'}}>
                <Text
                  text={'||'}
                  sx={{ fontWeight: 500, margin: '1rem 0',color:'red' }}
                ></Text>
              <Text text={"Latest News"} sx={{ fontWeight: 700, margin: '1rem 0rem' }} />
              </Box>
              {dashboardNewsDataApi?.reviews?.slice(6, 12).map((val) => (
                <Box sx={{ marginTop: '1rem' }}>
                  <SideNewCards data={val} />
                </Box>
              ))}
            </Box>
           </Box>
          </Box>
        </Box>
        <Box
          className="MobileViewRemove"
          sx={{ width: '180px', height: '37.5rem', background: '#0d0b52',position:'sticky',top:0 }}
        >
           <img 
           style={{cursor:'pointer'}}

            onClick={() => openAdWhatsApp()}
           className="advertise_img" src="/Assets/ads/rightSideImage.jpg" />
        </Box>
      </Box>
      <Box
        sx={{
          width: '100%',
          height: 'auto',
          background: 'transparent',
          marginBottom: '1rem',
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box>
          <Text
            sx={{ color: '#767676', marginBottom: '5px', fontSize: '10px' }}
            text={'-Advertisement-'}
          />
          <Box className="desktop-advertise" sx={{ maxWidth: '728px', height: '90px' }}>
                <img
                onClick={() => openAdWhatsApp()}
                style={{height:'100%',width:'100%',cursor:'pointer'}} className="advertise_img" src="/Assets/ads/728x90ad.jpg" />

          </Box>
          <Box className="mobile-advertise" sx={{ maxWidth: '728px', height: '50px' }}>
                <img
                onClick={() => openAdWhatsApp()}
                style={{height:'100%',width:'100%',cursor:'pointer'}} className="advertise_img" src="/Assets/ads/shilp-mobile-ad-300x50-2.jpg" />

          </Box>
        </Box>
      </Box>
      </>
      )}

     
    </>
  );
}
