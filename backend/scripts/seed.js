require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Stock = require('../models/Stock');
const Portfolio = require('../models/Portfolio');

const seed = async () => {
    await connectDB();

    await Promise.all([User.deleteMany({}), Stock.deleteMany({}), Portfolio.deleteMany({})]);

    const admin = await User.create({ name: 'Admin User', email: 'admin@tradepro.dev', password: 'Admin@123', role: 'ADMIN' });
    const user = await User.create({ name: 'Demo User', email: 'user@tradepro.dev', password: 'User@1234', role: 'USER' });
    await Portfolio.create([{ userId: admin._id, holdings: [] }, { userId: user._id, holdings: [] }]);

    await Stock.insertMany([
        {
            symbol: 'AAPL',
            companyName: 'Apple Inc',
            currentPrice: 187.45,
            marketCap: 2900000000000,
            sector: 'Technology',
            volume: 82000000,
            dayHigh: 189.12,
            dayLow: 185.9,
            previousClose: 186.2,
        },
        {
            symbol: 'MSFT',
            companyName: 'Microsoft Corp',
            currentPrice: 412.3,
            marketCap: 3100000000000,
            sector: 'Technology',
            volume: 34000000,
            dayHigh: 415.9,
            dayLow: 408.7,
            previousClose: 409.9,
        },
        {
            symbol: 'TSLA',
            companyName: 'Tesla Inc',
            currentPrice: 176.85,
            marketCap: 560000000000,
            sector: 'Automotive',
            volume: 95000000,
            dayHigh: 179.5,
            dayLow: 173.1,
            previousClose: 174,
        },
    ]);

    console.log('Seed completed');
    await mongoose.connection.close();
};

seed().catch(async (error) => {
    console.error(error);
    await mongoose.connection.close();
    process.exit(1);
});
