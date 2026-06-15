const ApiError = require('../utils/ApiError');

const errorMiddleware = (err, _req, res, _next) => {
    const statusCode = err instanceof ApiError ? err.statusCode : 500;
    const message = err.message || 'Internal server error';

    res.status(statusCode).json({
        success: false,
        message,
        data: {},
    });
};

module.exports = errorMiddleware;
