import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const useApi = () => {
  const addWebPage = async (url) => {
    try {
      const response = await api.post('/AddWebPage', { url });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to add webpage');
    }
  };

  const getCommandOutput = async (command) => {
    try {
      const response = await api.post('/GetCommandOutput', { command });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to execute command');
    }
  };

  return {
    addWebPage,
    getCommandOutput,
  };
};

export default api;