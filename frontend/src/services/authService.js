import API from './api';

const authService = {
    register: (data) => API.post('/auth/register', data),
    login: (data) => API.post('/auth/login', data),
    logout: () => API.post('/auth/logout'),
    getProfile: () => API.get('/auth/profile'),
};

export default authService;
