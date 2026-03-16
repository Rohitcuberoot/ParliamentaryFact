import { appConstants } from 'helpers/constants/appConstants';

export const BASE_URL = String(appConstants.apiBaseURL || '').replace(/\/+$/, '');

export const fetchFromAPI = async (endpoint, params, rejectWithValue) => {
  try {
    const normalizedEndpoint = String(endpoint || '').replace(/^\/+/, '');
    const queryString = params ? `?${new URLSearchParams(params)}` : "";
    const response = await fetch(`${BASE_URL}/${normalizedEndpoint}${queryString}`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    return rejectWithValue(err.message);
  }
};
