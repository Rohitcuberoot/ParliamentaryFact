import { createTheme } from '@mui/material/styles';

const primaryTheme = createTheme({
  components: {
    MuiContainer: {
      styleOverrides: {
        // Default MUI `Container` uses `maxWidth="lg"` which is 1200px.
        // Override it to 1300px across the app.
        maxWidthLg: {
          '@media (min-width:1200px)': {
            maxWidth: '1300px',
          },
        },
      },
    },
  },
});

export { primaryTheme };
