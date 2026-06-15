import API from './api';

const tradeService = {
    buyStock: (stockId, quantity) => API.post('/trades/buy', { stockId, quantity }),
    sellStock: (stockId, quantity) => API.post('/trades/sell', { stockId, quantity }),
};

export default tradeService;
