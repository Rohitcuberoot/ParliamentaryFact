import { Box, Divider } from '@mui/material';
import Text from 'components/common/Text';
import '../App.css';
import parse from 'html-react-parser';
import  { useEffect } from 'react';

export default function PrivacyPolicyContainer({
  data,
  heading,
  contentTextSx,
  highlightSectionHeadings = true,
}) {
  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  const isSectionHeading = (value) =>
    typeof value === 'string' && /^\d+\.\s+/.test(value.trim());

  return (
    <Box
      className="aboutContainer"
      sx={{ display: 'flex', margin: '10px', gap: '1rem' }}
    >
      <Box
        className="aboutTabVal privacytabVal"
        sx={{
          alignSelf: 'flex-start',
          position: 'sticky',
          top: '10px',
          marginLeft: '1rem',
          gap: '1rem',
        }}
      >
        <Box>
          <Text
            sx={{
              color: '#000',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
            text={heading}
          />
          <Divider sx={{ marginTop: '8px' }} />
        </Box>
      </Box>
      <div style={{ background: 'rgba(0, 0, 0, 0.12)', width: '2px' }}></div>
      <Box
        className="aboutContent"
        sx={{ display: 'flex', flexDirection: 'column' }}
      >
        <Box sx={{alignSelf:'center',borderBottom:'2px solid rgba(0, 0, 0, 0.12)',padding:'0 1rem'}}>
        <Text
          sx={{
            fontWeight:'bold',
            fontSize:{ xs:'1.2rem', sm:'1.5rem', md:'1.8rem' },
            whiteSpace:'nowrap'
          }}
          text={heading}
        ></Text>
        </Box>
        {data.map((val, index) => (
          <Text
            sx={{
              fontSize: '14px',
              color:
                highlightSectionHeadings && isSectionHeading(val)
                  ? '#000'
                  : '#353434',
              fontWeight:
                highlightSectionHeadings && isSectionHeading(val)
                  ? 'bold'
                  : 'normal',
              mb:
                highlightSectionHeadings && isSectionHeading(val)
                  ? '0.2rem'
                  : '1rem',
              ...contentTextSx,
            }}
            text={parse(val)}
          />
        ))}
      </Box>
    </Box>
  );
}
