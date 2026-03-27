import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:4001/api', // <--- Verifica que el puerto sea 4001
});

// Agregamos el Token que usa tu simulador para que Node no nos rebote
API.interceptors.request.use((config) => {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiY29tcGFueV9pZCI6MSwiaWF0IjoxNzc0NjE2NTcxLCJleHAiOjE3NzcyMDg1NzF9.5Zi2dC5ZPiMEtI_JYsj89sjhssROAgReaz3XaUnh-mk";
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;