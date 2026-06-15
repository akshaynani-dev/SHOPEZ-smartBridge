const mongoose = require('mongoose');

const historicalDataSchema = new mongoose.Schema(
    {
        date: { type: Date, required: true },
        open: { type: Number, required: true },
        high: { type: Number, required: true },
        low: { type: Number, required: true },
        close: { type: Number, required: true },
        volume: { type: Number, required: true },
    },
    { _id: false }
);

const stockSchema = new mongoose.Schema(
    {
        symbol: { type: String, required: true, unique: true, uppercase: true, trim: true, index: true },
        companyName: { type: String, required: true, trim: true, index: true },
        currentPrice: { type: Number, required: true, min: 0 },
        marketCap: { type: Number, default: 0 },
        sector: { type: String, default: 'General' },
        volume: { type: Number, default: 0 },
        dayHigh: { type: Number, default: 0 },
        dayLow: { type: Number, default: 0 },
        previousClose: { type: Number, default: 0 },
        historicalData: { type: [historicalDataSchema], default: [] },
    },
    { timestamps: { createdAt: true, updatedAt: true } }
);

module.exports = mongoose.model('Stock', stockSchema);
