import axios from 'axios';

axios.interceptors.request.use(
  async function (config) {
    console.log('REQUEST URL:', config.baseURL, config.url);
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

axios.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    console.log('RESPONSE ERROR:', error.response?.status, error.config?.url);
    return Promise.reject(error);
  },
);

export default axios;