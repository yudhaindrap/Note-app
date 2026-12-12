import axios from 'axios';

export const API_URL = process.env.REACT_APP_API_URL || 'https://note-app-8r1f.onrender.com';

export function authConfig() {
  return { headers: { Authorization: localStorage.getItem('token') || '' } };
}

export default axios;
