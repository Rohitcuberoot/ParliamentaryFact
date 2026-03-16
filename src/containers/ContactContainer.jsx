import {
  Box,
  Divider,
  TextField,
  Button,
  Grid,
  Snackbar,
  CircularProgress,
  Alert,
} from '@mui/material';
import Text from 'components/common/Text';
import '../App.css';
import parse from 'html-react-parser';
import { useState, useEffect } from 'react';
import { dashboardNewsApiAction } from 'stores/redux/apiSlices/DashboardNewsSlice/dashboardNewsApiSlice';

export default function ContactContainer() {
  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  const [contactUs] = dashboardNewsApiAction.contactUs();

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    mobile: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [alertType, setAlertType] = useState('success');

  // Handle form input change
  const handleChange = (e) => {
    if(e.target.name==='mobile'){
        e.target.value.replace(/\D/g, "")
      if(e.target.value.length>10)return}
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Show loading spinner

    try {
      // Call API to submit the form
      await contactUs({
        name: formData.name,
        email: formData.email,
        phone_number: formData.mobile,
        organization: formData.organization,
        message: formData.message,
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
        message: '',
      })
    }
  };

  // Close Snackbar
  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const data = [
    'Parliamentary Fact is owned by Cuberoot Technologies Private Limited. For more information,',
    'Contact Our Newsroom - Have a suggestion for us or feedback on a story or editorial project or have a story idea, you can work with us freelance and create articles, videos etc. on issues that interest you. Send your story ideas to- ',
    `<a href ="mailto:team@parliamentaryfact.com">team@parliamentaryfact.com</a>`,
    `<a href ="mailto:editor@parliamentaryfact.com">editor@parliamentaryfact.com</a>`,
    'Subject to legal advice where appropriate, we promptly acknowledge and correct any serious factual errors. Any corrections are notified at the bottom of the article. If removal is required, an explanation is provided as to why.',
    `See something that is not right? You can contact our Grievance Officer <a href="mailto:at-grievance@parliamentaryfact.com">at-grievance@parliamentaryfact.com</a>`,
  ];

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
          top: '2rem',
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
            text={'Contact Us'}
          />
          <Divider sx={{ marginTop: '8px' }} />
        </Box>
      </Box>

      <div style={{ background: 'rgba(0, 0, 0, 0.12)', width: '2px' }}></div>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Box
          sx={{
            alignSelf: 'center',
            borderBottom: '2px solid rgba(0, 0, 0, 0.12)',
            padding: '0 1rem',
          }}
        >
          <Text
            sx={{ fontWeight: 'bold', fontSize: '1.8rem' }}
            text={'Contact us'}
          />
        </Box>
        <Box className="contactContainer" sx={{ display: 'flex',gap:'0.5rem' }}>
          <Box>
            <Box
              className="aboutContent"
              sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
            >
              {data.map((val, index) => (
                <Text key={index} sx={{ color: '#353434  ', fontSize: '14px' }} text={parse(val)} />
              ))}
            </Box>

            <Box sx={{ marginTop: '1rem' }}>
              <Text
                sx={{ color: '#000', fontWeight: 'bold' }}
                text={'Head Office and Mailing Address:'}
              />
              <Text
                sx={{ color: '#767676' }}
                text={'Cuberoot Technologies Private Limited'}
              />
              <Text
                sx={{ color: '#767676' }}
                text={'A114, Sukhdev Market,'}
              />
              <Text
                sx={{ color: '#767676' }}
                text={'New Delhi -110003'}
              />
            </Box>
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
                    value={formData.mobile.replace(/\D/g, "")}
                    onChange={handleChange}
                    size="small"
                    margin="dense"
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    multiline
                    rows={3}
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

      {/* Snackbar for alerts */}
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
