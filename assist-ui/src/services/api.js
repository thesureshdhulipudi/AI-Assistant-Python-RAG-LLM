import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export async function askAssistant(question) {
  const response = await api.post('/api/v1/assistant/ask', { question });
  return response.data;
}
