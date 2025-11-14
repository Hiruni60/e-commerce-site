import axios from 'axios';

export default axios.create({
  baseURL: 'http://localhost:5000/api', // backend URL (or dummy)
  headers: { 'Content-Type': 'application/json' },
});
