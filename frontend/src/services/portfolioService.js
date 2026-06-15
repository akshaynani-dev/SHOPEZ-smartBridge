import API from './api';

const portfolioService = {
    getPortfolio: () => API.get('/portfolio'),
    getPerformance: () => API.get('/portfolio/performance'),
    getHistory: () => API.get('/portfolio/history'),
};

export default portfolioService;
