import API from './api';

const stockService = {
    getStocks: (page = 1, limit = 10, search = '', sector = '') =>
        API.get('/stocks', { params: { page, limit, search, sector } }),
    getStockById: (id) => API.get(`/stocks/${id}`),
    createStock: (data) => API.post('/stocks', data),
    updateStock: (id, data) => API.put(`/stocks/${id}`, data),
    deleteStock: (id) => API.delete(`/stocks/${id}`),
};

export default stockService;
