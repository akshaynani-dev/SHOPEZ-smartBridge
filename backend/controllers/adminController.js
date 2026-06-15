const User = require('../models/User');
const Stock = require('../models/Stock');
const Transaction = require('../models/Transaction');
const asyncHandler = require('../utils/asyncHandler');

const getAdminStats = asyncHandler(async (_req, res) => {
    const [totalUsers, totalStocks, totalTrades, trades] = await Promise.all([
        User.countDocuments(),
        Stock.countDocuments(),
        Transaction.countDocuments(),
        Transaction.find().lean(),
    ]);

    const platformVolume = trades.reduce((sum, t) => sum + t.totalAmount, 0);

    res.status(200).json({
        success: true,
        message: 'Admin statistics fetched successfully',
        data: { totalUsers, totalStocks, totalTrades, platformVolume },
    });
});

const getUsers = asyncHandler(async (_req, res) => {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json({ success: true, message: 'Users fetched successfully', data: { users } });
});

const updateUserRole = asyncHandler(async (req, res) => {
    const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true, runValidators: true }).select('-password');
    res.status(200).json({ success: true, message: 'User updated successfully', data: { user } });
});

const getAllTransactions = asyncHandler(async (_req, res) => {
    const transactions = await Transaction.find()
        .populate('userId', 'name email role')
        .populate('stockId', 'symbol companyName')
        .sort({ createdAt: -1 });

    res.status(200).json({ success: true, message: 'Transactions fetched successfully', data: { transactions } });
});

module.exports = { getAdminStats, getUsers, updateUserRole, getAllTransactions };
