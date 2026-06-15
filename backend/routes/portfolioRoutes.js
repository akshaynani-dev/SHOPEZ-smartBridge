const express = require('express');
const { getPortfolio, getPortfolioPerformance, getPortfolioHistory } = require('../controllers/portfolioController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getPortfolio);
router.get('/performance', authMiddleware, getPortfolioPerformance);
router.get('/history', authMiddleware, getPortfolioHistory);

module.exports = router;
