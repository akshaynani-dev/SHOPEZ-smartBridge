const Portfolio = require('../models/Portfolio');
const Stock = require('../models/Stock');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const getPortfolio = asyncHandler(async (req, res) => {
    const portfolio = await Portfolio.findOne({ userId: req.user._id }).populate('holdings.stockId');
    res.status(200).json({
        success: true,
        message: 'Portfolio fetched successfully',
        data: { portfolio: portfolio || { userId: req.user._id, holdings: [] } },
    });
});

const getPortfolioPerformance = asyncHandler(async (req, res) => {
    const portfolio = await Portfolio.findOne({ userId: req.user._id }).lean();
    const user = await User.findById(req.user._id).lean();

    if (!portfolio || portfolio.holdings.length === 0) {
        return res.status(200).json({
            success: true,
            message: 'Portfolio performance fetched successfully',
            data: { investedValue: 0, currentValue: 0, profitLoss: 0, cashBalance: user?.balance || 0 },
        });
    }

    const stockIds = portfolio.holdings.map((h) => h.stockId);
    const stocks = await Stock.find({ _id: { $in: stockIds } }).lean();
    const stockMap = new Map(stocks.map((s) => [s._id.toString(), s]));

    let investedValue = 0;
    let currentValue = 0;
    portfolio.holdings.forEach((holding) => {
        investedValue += holding.quantity * holding.averagePrice;
        const stock = stockMap.get(holding.stockId.toString());
        currentValue += holding.quantity * (stock?.currentPrice || 0);
    });

    const profitLoss = currentValue - investedValue;

    res.status(200).json({
        success: true,
        message: 'Portfolio performance fetched successfully',
        data: { investedValue, currentValue, profitLoss, cashBalance: user?.balance || 0 },
    });
});

const getPortfolioHistory = asyncHandler(async (req, res) => {
    const history = await Transaction.find({ userId: req.user._id })
        .populate('stockId', 'symbol companyName currentPrice')
        .sort({ createdAt: -1 });

    res.status(200).json({ success: true, message: 'Portfolio history fetched successfully', data: { history } });
});

module.exports = { getPortfolio, getPortfolioPerformance, getPortfolioHistory };
