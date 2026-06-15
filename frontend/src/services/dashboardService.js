import API from './api';

const dashboardService = {
    getMarketDashboard: () => API.get('/dashboard/market'),
    getTopGainers: () => API.get('/dashboard/top-gainers'),
    getTopLosers: () => API.get('/dashboard/top-losers'),
    getMostActive: () => API.get('/dashboard/most-active'),
};

export default dashboardService;
