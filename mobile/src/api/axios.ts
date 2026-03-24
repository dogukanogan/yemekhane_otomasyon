import axios from 'axios';
import { Platform } from 'react-native';

// iOS simülatöründe localhost çalışırken fiziksel cihazlarda bilgisayarın yerel IP'si gerekir.
// Bilgisayarınızın güncel IP adresini otomatik olarak ekledik.
const baseURL = 'http://172.20.10.2:3001/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export default api;
