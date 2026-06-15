const Stock = require('../models/Stock');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const getStocks = asyncHandler(async (req, res) => {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const sort = req.query.sort || '-createdAt';
    const search = req.query.search || '';
    const sector = req.query.sector;

    const query = {};
    if (search) {
        query.$or = [
            { symbol: { $regex: search, $options: 'i' } },
            { companyName: { $regex: search, $options: 'i' } },
        ];
    }
    if (sector) query.sector = sector;

    const [items, total] = await Promise.all([
        Stock.find(query).sort(sort).skip((page - 1) * limit).limit(limit),
        Stock.countDocuments(query),
    ]);

    res.status(200).json({
        success: true,
        message: 'Stocks fetched successfully',
        data: {
            items,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        },
    });
});

const getStockById = asyncHandler(async (req, res) => {
    const stock = await Stock.findById(req.params.id);
    if (!stock) throw new ApiError(404, 'Stock not found');

    res.status(200).json({ success: true, message: 'Stock fetched successfully', data: { stock } });
});

const createStock = asyncHandler(async (req, res) => {
    const stock = await Stock.create(req.body);
    res.status(201).json({ success: true, message: 'Stock created successfully', data: { stock } });
});

const updateStock = asyncHandler(async (req, res) => {
    const stock = await Stock.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!stock) throw new ApiError(404, 'Stock not found');

    res.status(200).json({ success: true, message: 'Stock updated successfully', data: { stock } });
});

const deleteStock = asyncHandler(async (req, res) => {
    const stock = await Stock.findByIdAndDelete(req.params.id);
    if (!stock) throw new ApiError(404, 'Stock not found');

    res.status(200).json({ success: true, message: 'Stock deleted successfully', data: {} });
});

module.exports = { getStocks, getStockById, createStock, updateStock, deleteStock };
