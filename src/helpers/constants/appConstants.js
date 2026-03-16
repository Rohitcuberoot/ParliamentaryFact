/* eslint-disable no-undef */
const stripTrailingSlashes = (value) => String(value || '').replace(/\/+$/, '');

const apiEndpoint = stripTrailingSlashes(
  // set in `vite.config.js` -> define: { 'process.env': { API_ENDPOINT: ... } }
  process.env.API_ENDPOINT || 'http://localhost:4001'
);

// In development, use same-origin paths so Vite's `server.proxy` can forward `/API/*` and `/admin/*`
// to the configured backend. This avoids browser CORS errors.
const apiOrigin = import.meta.env?.DEV ? '' : apiEndpoint;

const appConstants = {
  apiBaseURL: `${apiOrigin}/API/`,
  BACKEND_IMAGE_URL: `${apiOrigin}/admin/DO4U/uploads/`,

  localStorage: {
    tokenKey: 'token',
  },
};

export { appConstants };
