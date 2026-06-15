const axios = require('axios');
const Stock = require('../models/Stock');
const logger = require('../utils/logger');

const getMockPrice = (basePrice) => {
    const variance = (Math.random() - 0.5) * 4;
    return Math.max(1, Number((basePrice + variance).toFixed(2)));
};

const updatePricesFromMock = async () => {
    const stocks = await Stock.find();
    await Promise.all(
        stocks.map(async (stock) => {
            const currentPrice = getMockPrice(stock.currentPrice || 100);
            const dayHigh = Math.max(stock.dayHigh || 0, currentPrice);
            const dayLow = stock.dayLow ? Math.min(stock.dayLow, currentPrice) : currentPrice;

            stock.previousClose = stock.currentPrice;
            stock.currentPrice = currentPrice;
            stock.dayHigh = dayHigh;
            stock.dayLow = dayLow;
            stock.volume = (stock.volume || 0) + Math.floor(Math.random() * 1000);
            stock.historicalData.push({
                date: new Date(),
                open: stock.previousClose || currentPrice,
                high: dayHigh,
                low: dayLow,
                close: currentPrice,
                volume: stock.volume,
            });
            stock.historicalData = stock.historicalData.slice(-90);
            await stock.save();
        })
    );
};

const tryExternalSync = async () => {
    const endpoint = process.env.STOCK_API_URL;
    if (!endpoint) return false;

    try {
        await axios.get(endpoint, { timeout: 4000 });
        return false;
    } catch {
        return false;
    }
};

const runCycle = async () => {
    try {
        const synced = await tryExternalSync();
        if (!synced) await updatePricesFromMock();
        logger.info('Stock prices updated');
    } catch (error) {
        logger.error('Stock price update failed', { message: error.message });
    }
};

const startStockPricePolling = () => {
    const interval = Number(process.env.STOCK_POLL_INTERVAL_MS || 30000);
    setInterval(runCycle, interval);
    logger.info('Stock polling service started', { interval });
};

module.exports = { startStockPricePolling, runCycle };
