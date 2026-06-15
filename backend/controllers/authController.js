const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const logger = require('../utils/logger');

const issueToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });

const register = asyncHandler(async (req, res) => {
    const { name, email, password, profileImage } = req.body;

    const existing = await User.findOne({ email });
    if (existing) throw new ApiError(409, 'Email already registered');

    const user = await User.create({ name, email, password, profileImage: profileImage || '' });
    await Portfolio.create({ userId: user._id, holdings: [] });

    const token = issueToken(user._id.toString());
    logger.info('User registered', { userId: user._id, email: user.email });

    res.status(201).json({
        success: true,
        message: 'Registration successful',
        data: {
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                balance: user.balance,
                profileImage: user.profileImage,
            },
        },
    });
});

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');

    if (!user) throw new ApiError(401, 'Invalid credentials');

    const valid = await user.comparePassword(password);
    if (!valid) throw new ApiError(401, 'Invalid credentials');

    const token = issueToken(user._id.toString());
    logger.info('User login', { userId: user._id, email: user.email });

    res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                balance: user.balance,
                profileImage: user.profileImage,
            },
        },
    });
});

const logout = asyncHandler(async (_req, res) => {
    res.status(200).json({ success: true, message: 'Logout successful', data: {} });
});

const profile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) throw new ApiError(404, 'User not found');

    res.status(200).json({
        success: true,
        message: 'Profile fetched successfully',
        data: { user },
    });
});

module.exports = { register, login, logout, profile };
