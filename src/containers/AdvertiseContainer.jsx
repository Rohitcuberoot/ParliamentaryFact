import { Box, Divider, TextField, Button, Grid, Container, Snackbar, Alert, CircularProgress } from '@mui/material';
import Text from 'components/common/Text';
import '../App.css';
import parse from 'html-react-parser';
import { useState, useEffect } from 'react';
import { dashboardNewsApiAction } from 'stores/redux/apiSlices/DashboardNewsSlice/dashboardNewsApiSlice';

export default function AdvertiseContainer() {
  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  const [advertiseWithUs] = dashboardNewsApiAction.advertiseWithUs();
  const data = [
    "Parliamentary Fact expertly combines factual reporting, news, and insightful opinions to captivate a diverse audience across India’s extensive market of products and services. ",
    "Our site delivers real-time updates on politics, Parliament, Parliamentarian and their constituencies, technology, lifestyle, and events through text, images, and videos. We offer advertisers a powerful platform to connect with a high-profile and engaged audience both in India and internationally.",
    `Choose <a href="www.parliamentaryfact.com">www.parliamentaryfact.com</a> to reach an informed and engaged audience. For more information, please contact us at-`,
  ];
  const [loading, setLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [alertType, setAlertType] = useState('success');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    mobile: '',
  });

  const handleChange = (e) => {
    if(e.target.name==='mobile'){
        e.target.value.replace(/\D/g, "")
      if(e.target.value.length>10)return}
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Show loading spinner

    try {
      // Call API to submit the form
      await advertiseWithUs({
        name: formData.name,
        email: formData.email,
        phone_number: formData.mobile,
        organization: formData.organization,
      }).unwrap(); // Extract the fulfilled value
      setAlertType('success');
      setResponseMessage('Your message has been successfully submitted!');
    } catch (error) {
      setAlertType('error');
      setResponseMessage('There was an error submitting the form. Please try again.');
    } finally {
      setLoading(false); // Hide loading spinner
      setOpenSnackbar(true); // Show alert
      setFormData({
        name: '',
        organization: '',
        email: '',
        mobile: '',
      })
    }
  };
  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  return (
    <Box
      className="aboutContainer"
      sx={{ display: 'flex', margin: '2rem', gap: '2rem' }}
    >
      <Box
        className="aboutTabVal privacytabVal"
        sx={{
          alignSelf: 'flex-start',
          position: 'sticky',
          top: '1rem',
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
            text={"Advertise with us"}
          />
          <Divider sx={{ marginTop: '8px' }} />
        </Box>
      </Box>

      <div style={{ background: 'rgba(0, 0, 0, 0.12)', width: '2px' }}></div>
      <Box sx={{display:'flex',flexDirection:'column',gap:'1rem'}}>
      <Box sx={{ alignSelf: 'center', borderBottom: '2px solid rgba(0, 0, 0, 0.12)', padding: '0 1rem' }}>
            <Text sx={{ fontWeight: 'bold', fontSize: '1.8rem' }} text={"Advertise with us"} />
          </Box>
<Box className="contactContainer" sx={{display:'flex',gap:'0.5rem'}}>
      <Box>
        <Box
          className="aboutContent"
          sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          {data.map((val, index) => (
            <Text
              key={index}
              sx={{ color: '#353434  ', fontSize: '14px' }}
              text={parse(val)}
            />
          ))}
        </Box>

        <Box sx={{ marginTop: '1rem' }}>
          <Text
            sx={{ color: '#000', fontWeight: 'bold' }}
            text={"Head Office and Mailing Address:"}
          />
          <Text sx={{ color: '#767676' }} text={"Cuberoot Technologies Private Limited"} />
          <Text sx={{ color: '#767676' }} text={"A114, Sukhdev Market"} />
          <Text sx={{ color: '#767676' }} text={"New Delhi -110003"} />
        </Box>

        {/* Contact Form */}
      </Box>
      <Box sx={{ width: '50%', alignSelf: 'center' }}>
  <form onSubmit={handleSubmit}>
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          size="small"  
          margin="dense"  
          required
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Organization Name"
          name="organization"
          value={formData.organization}
          onChange={handleChange}
          size="small" 
          margin="dense"  
          required
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          size="small"  
          margin="dense"  
          required
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Mobile"
          name="mobile"
          type="tel"
          value={formData.mobile}
          onChange={handleChange}
          size="small"  
          margin="dense"  
          required
        />
      </Grid>
      <Grid item xs={12}>
                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="small"
                    disabled={loading}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Submit'}
                  </Button>
                </Grid>
    </Grid>
  </form>
</Box>
</Box>
</Box>
<Snackbar
   sx={{height:'100px',width:'max-content',top:0,left:'63% !important'}}
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={alertType}
          sx={{ width: '100%' }}
        >
          {responseMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
