import { Box, Divider, Menu, MenuItem, useMediaQuery } from '@mui/material';
import Text from 'components/common/Text';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { StickyFooter } from './StickyFooter';

export default function Footer({ data, setIndex }) {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMoreClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const footer = data;

  const footerDescrip = [
    { label: 'About the Parliamentary Fact', link: '/about-us' },
    { label: 'Terms of Use', link: '/terms-and-conditions' },
    { label: 'Privacy Policy', link: '/privacy-policy' },
    { label: 'Contact', link: '/contact-us' },
    { label: 'Advertise with us', link: '/advertise-with-us' },
    { label: 'Disclaimer', link: '/descleamer' },
  ];

  return (
    <>
      {/* 🔹 Line Before Footer */}
     <Divider
  sx={{
    width: '100%',
    borderBottomWidth: '2px',
    borderColor: '#888',   // darker color
  }}
/>
      <Box
  sx={{
    width: '100%',
    height: '10px',
    backgroundColor: '#444',
  }}
/>

      <Box
        sx={{
          width: '100%',
          background: '#cfcfcf',
          padding: '0 1rem',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Box
          sx={{
            margin: '2rem 0 0 0',
            display: 'flex',
            flexDirection: 'column',
            width: { xs: '100%', md: 'min-content' },
            justifyContent: 'center',
            alignItems: 'center',
            paddingBottom: { xs: '3rem', md: '0' },
          }}
        >
          <Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-start',
                cursor: 'pointer',
                alignItems: 'center',
                gap: '1.5rem',
                marginBottom: '2rem',
                flexWrap: 'wrap',
              }}
            >
              <img src="/footer_logo.png" alt="logo" />
              <Text
                sx={{ fontSize: '0.8rem', width: { xs: '100%', md: '80%' } }}
                text={
                  'Parliamentary Fact is a social entrepreneurship–driven research and media platform and an independent think tank committed to strengthening India’s parliamentary democracy. The platform focuses on tracking, analyzing, and evaluating the performance of Parliament, State Legislative Assemblies, and elected representatives using verified data, facts, and objective research.'
                }
              ></Text>
            </Box>

            <Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'left',
                  marginTop: '1rem',
                }}
              >
                <Box className="footerCategory">
                  <Box
                    sx={{ display: 'flex' }}
                    onClick={() => {
                      navigate('/');
                      setIndex(-1);
                    }}
                  >
                    <Text
                      text={'Home'}
                      sx={{
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        '&:hover': {
                          color: '#162eb7',
                        },
                      }}
                    />
                  </Box>

                  {footer?.slice(0, 6).map((val, index) => (
                    <Box
                      sx={{ display: 'flex' }}
                      onClick={() => {
                        navigate(`/news/categories/${val?.url}`, {
                          state: { category: val?.category },
                        });
                        setIndex(index);
                      }}
                      key={index}
                    >
                      <Text
                        text={val?.category}
                        sx={{
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textWrap: 'nowrap',
                          '&:hover': {
                            color: '#162eb7',
                          },
                        }}
                      />
                      {val?.subhead && <ExpandMoreIcon />}
                    </Box>
                  ))}

                  {footer?.length > 6 && (
                    <Box
                      sx={{ display: 'flex', cursor: 'pointer' }}
                      onClick={handleMoreClick}
                    >
                      <MoreVertIcon sx={{ fontSize: '1.2rem' }} />
                    </Box>
                  )}
                </Box>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  {footer?.slice(6).map((val, index) => (
                    <MenuItem
                      sx={{ fontSize: '12px' }}
                      onClick={() => {
                        navigate(`/news/categories/${val?.url}`, {
                          state: { category: val?.category },
                        });
                        handleClose();
                      }}
                      key={index}
                    >
                      {val?.category}
                    </MenuItem>
                  ))}
                </Menu>
              </Box>
            </Box>

            <Divider sx={{ marginTop: '2rem', marginBottom: '2rem' }} />

            <Box
              sx={{
                width: { xs: '100%', md: 'max-content' },
                display: 'flex',
                flexDirection: 'column',
                gap: '0.8rem',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  justifyContent: 'space-between',
                  alignItems: { xs: 'flex-start', md: 'flex-start' },
                  gap: '1rem',
                }}
              >
                <Box className="footerCategory">
                  {footerDescrip.map((val) => (
                    <Text
                      onClick={() => {
                        navigate(val.link);
                        setIndex(-2);
                      }}
                      key={val.label}
                      text={val.label}
                      sx={{
                        fontSize: '0.7rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        '&:hover': {
                          color: '#162eb7',
                        },
                      }}
                    />
                  ))}
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <Box display="flex" gap="8px">
                    <img
                      style={{ height: '25px', cursor: 'pointer' }}
                      onClick={() =>
                        (window.location.href =
                          ' https://www.facebook.com/profile.php?id=100088959852699')
                      }
                      src="/Assets/icons/facebook.png"
                    />
                    <img
                      style={{ height: '25px', cursor: 'pointer' }}
                      onClick={() =>
                        (window.location.href =
                          'https://x.com/parliamentaryf7')
                      }
                      src="/Assets/icons/twitterX.png"
                    />
                    <img
                      style={{ height: '25px', cursor: 'pointer' }}
                      onClick={() =>
                        (window.location.href =
                          'https://www.instagram.com/parliamentaryfacts/?hl=en')
                      }
                      src="/Assets/icons/instagram.png"
                    />
                    <img
                      style={{ height: '25px', cursor: 'pointer' }}
                      onClick={() =>
                        (window.location.href =
                          'https://www.youtube.com/channel/UCmiD-5GplSufIcKYQ-fHNUQ')
                      }
                      src="/Assets/icons/youtube.png"
                    />
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                    }}
                  >
                    <Text
                      text={'Head Office and Mailing Address :'}
                      sx={{
                        fontSize: '0.7rem',
                        fontWeight: 500,
                      }}
                    />
                    <Text
                      sx={{ fontSize: '10px' }}
                      text={
                        'A114, Sukhdev Market, New Delhi -110003'
                      }
                    />
                  </Box>
                </Box>
              </Box>

              <Divider sx={{ my: '0.2rem' }} />

              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                   marginLeft: '90px',
                }}
              >
                <Text
                  text={
                    'Copyright 2024 Parliamentary Fact. All rights reserved. The Parliamentary Fact is not responsible for the content of external sites.'
                  }
                  sx={{
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    marginBottom: 0,
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>

        <StickyFooter />
      </Box>
    </>
  );
}
