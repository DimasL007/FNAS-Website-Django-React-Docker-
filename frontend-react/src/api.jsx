import axios from 'axios';

// Автоматично визначає хост – працює на localhost, на IP в мережі, на продакшені
const baseURL = window.location.hostname === 'localhost'
    ? 'http://localhost/api'
    : `http://${window.location.hostname}/api`;

const api = axios.create({
    baseURL,
    withCredentials: true,
});

export default api;