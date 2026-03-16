import { Box } from '@mui/material';
import {
  buildWhatsAppLink,
  DEFAULT_AD_WHATSAPP_NUMBER,
  openInNewTab,
} from 'helpers/ads';

const AdvertisementLayout = ({ children }) => {
  const leftWhatsAppNumber =
    import.meta.env.VITE_AD_LEFT_WHATSAPP_NUMBER || DEFAULT_AD_WHATSAPP_NUMBER;
  const leftWhatsAppText = import.meta.env.VITE_AD_LEFT_WHATSAPP_TEXT;
  const rightWhatsAppNumber =
    import.meta.env.VITE_AD_RIGHT_WHATSAPP_NUMBER || DEFAULT_AD_WHATSAPP_NUMBER;
  const rightWhatsAppText = import.meta.env.VITE_AD_RIGHT_WHATSAPP_TEXT;

  const leftFallbackUrl = buildWhatsAppLink(
    DEFAULT_AD_WHATSAPP_NUMBER,
    leftWhatsAppText
  );
  const rightFallbackUrl = buildWhatsAppLink(
    DEFAULT_AD_WHATSAPP_NUMBER,
    rightWhatsAppText
  );

  const leftClickUrl =
    buildWhatsAppLink(leftWhatsAppNumber, leftWhatsAppText) || leftFallbackUrl;
  const rightClickUrl =
    buildWhatsAppLink(rightWhatsAppNumber, rightWhatsAppText) ||
    rightFallbackUrl;

  return (
    <Box
      style={{
        color: '#00000080',
        backgroundColor: '#EEF3F7',
        fontFamily: '"Sora", sans-serif',
        scrollbarColor: 'transparent transparent',
        display: 'flex',
        position: 'relative',
        width: '100%',
        justifyContent: 'center',
      }}
    >
      <Box
        className="MobileViewRemove"
        sx={{
          width: '140px',
          height: '100vh',
          background: '#fff',
          position: 'sticky',
          top: 0,
        }}
      >
        <img
          style={{ cursor: 'pointer' }}
          onClick={() => openInNewTab(leftClickUrl)}
          className="advertise_img"
          src="/Assets/ads/leftSideImage.jpg"
          alt="Advertisement"
        />
      </Box>
      <Box sx={{ width: { xs: '100%', md: '84%' } }}>{children}</Box>
      <Box
        className="MobileViewRemove"
        sx={{
          width: '140px',
          height: '100vh',
          background: '#fff',
          position: 'sticky',
          top: 0,
        }}
      >
        <img
          style={{ cursor: 'pointer' }}
          onClick={() => openInNewTab(rightClickUrl)}
          className="advertise_img"
          src="/Assets/ads/rightSideImage.jpg"
          alt="Advertisement"
        />
      </Box>
    </Box>
  );
};

export default AdvertisementLayout;
