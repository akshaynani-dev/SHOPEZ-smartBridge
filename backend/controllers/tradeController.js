const User = require('../models/User');
const Stock = require('../models/Stock');
const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const logger = require('../utils/logger');

const buyStock = asyncHandler(async (req, res) => {
    const { stockId, quantity } = req.body;

    const user = await User.findById(req.user._id);
    const stock = await Stock.findById(stockId);

    if (!stock) throw new ApiError(404, 'Stock not found');

    const totalAmount = stock.currentPrice * quantity;
    if (user.balance < totalAmount) throw new ApiError(400, 'Insufficient balance');

    user.balance -= totalAmount;
    await user.save();

    let portfolio = await Portfolio.findOne({ userId: user._id });
    if (!portfolio) {
        portfolio = await Portfolio.create({ userId: user._id, holdings: [] });
    }

    const idx = portfolio.holdings.findIndex((h) => h.stockId.toString() === stock._id.toString());
    if (idx === -1) {
        portfolio.holdings.push({ stockId: stock._id, quantity, averagePrice: stock.currentPrice });
    } else {
        const existing = portfolio.holdings[idx];
        const totalQty = existing.quantity + quantity;
        const weightedAverage = ((existing.quantity * existing.averagePrice) + (quantity * stock.currentPrice)) / totalQty;
        existing.quantity = totalQty;
        existing.averagePrice = weightedAverage;
    }

    await portfolio.save();

    const transaction = await Transaction.create({
        userId: user._id,
        stockId: stock._id,
        transactionType: 'BUY',
        quantity,
        price: stock.currentPrice,
        totalAmount,
    });

    logger.info('Trade BUY', { userId: user._id, stockId: stock._id, quantity, totalAmount });

    res.status(200).json({ success: true, message: 'Buy order executed', data: { transaction, balance: user.balance } });
});

const sellStock = asyncHandler(async (req, res) => {
    const { stockId, quantity } = req.body;

    const user = await User.findById(req.user._id);
    const stock = await Stock.findById(stockId);
    if (!stock) throw new ApiError(404, 'Stock not found');

    const portfolio = await Portfolio.findOne({ userId: user._id });
    if (!portfolio) throw new ApiError(400, 'No portfolio found');

    const idx = portfolio.holdings.findIndex((h) => h.stockId.toString() === stock._id.toString());
    if (idx === -1 || portfolio.holdings[idx].quantity < quantity) {
        throw new ApiError(400, 'Insufficient holdings to sell');
    }

    portfolio.holdings[idx].quantity -= quantity;
    if (portfolio.holdings[idx].quantity === 0) {
        portfolio.holdings.splice(idx, 1);
    }
    await portfolio.save();

    const totalAmount = stock.currentPrice * quantity;
    user.balance += totalAmount;
    await user.save();

    const transaction = await Transaction.create({
        userId: user._id,
        stockId: stock._id,
        transactionType: 'SELL',
        quantity,
        price: stock.currentPrice,
        totalAmount,
    });

    logger.info('Trade SELL', { userId: user._id, stockId: stock._id, quantity, totalAmount });

    res.status(200).json({ success: true, message: 'Sell order executed', data: { transaction, balance: user.balance } });
});

module.exports = { buyStock, sellStock };
