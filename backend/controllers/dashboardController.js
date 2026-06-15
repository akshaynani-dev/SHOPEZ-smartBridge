const Stock = require('../models/Stock');
const asyncHandler = require('../utils/asyncHandler');

const getMarketDashboard = asyncHandler(async (_req, res) => {
    const stocks = await Stock.find().lean();
    const totalMarketCap = stocks.reduce((sum, stock) => sum + (stock.marketCap || 0), 0);
    const totalVolume = stocks.reduce((sum, stock) => sum + (stock.volume || 0), 0);

    res.status(200).json({
        success: true,
        message: 'Market dashboard fetched successfully',
        data: {
            summary: {
                totalStocks: stocks.length,
                totalMarketCap,
                totalVolume,
            },
            stocks,
        },
    });
});

const getTopGainers = asyncHandler(async (_req, res) => {
    const stocks = await Stock.find().lean();
    const gainers = stocks
        .map((s) => ({ ...s, changePercent: s.previousClose ? ((s.currentPrice - s.previousClose) / s.previousClose) * 100 : 0 }))
        .sort((a, b) => b.changePercent - a.changePercent)
        .slice(0, 10);

    res.status(200).json({ success: true, message: 'Top gainers fetched successfully', data: { items: gainers } });
});

const getTopLosers = asyncHandler(async (_req, res) => {
    const stocks = await Stock.find().lean();
    const losers = stocks
        .map((s) => ({ ...s, changePercent: s.previousClose ? ((s.currentPrice - s.previousClose) / s.previousClose) * 100 : 0 }))
        .sort((a, b) => a.changePercent - b.changePercent)
        .slice(0, 10);

    res.status(200).json({ success: true, message: 'Top losers fetched successfully', data: { items: losers } });
});

const getMostActive = asyncHandler(async (_req, res) => {
    const items = await Stock.find().sort({ volume: -1 }).limit(10);
    res.status(200).json({ success: true, message: 'Most active stocks fetched successfully', data: { items } });
});

module.exports = { getMarketDashboard, getTopGainers, getTopLosers, getMostActive };
