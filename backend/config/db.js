const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI is not set');
    }

    await mongoose.connect(process.env.MONGO_URI);
    logger.info('MongoDB connected');
};

module.exports = connectDB;
