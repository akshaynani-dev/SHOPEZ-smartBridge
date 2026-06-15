const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const authMiddleware = asyncHandler(async (req, _res, next) => {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    const token = bearerToken || req.cookies?.token;

    if (!token) {
        throw new ApiError(401, 'Authentication token missing');
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(payload.id).select('-password');
        if (!user) {
            throw new ApiError(401, 'Invalid authentication token');
        }

        req.user = user;
        next();
    } catch (error) {
        throw new ApiError(401, 'Invalid or expired token');
    }
});

module.exports = authMiddleware;
