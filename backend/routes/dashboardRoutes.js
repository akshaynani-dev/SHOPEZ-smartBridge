const express = require('express');
const {
  getMarketDashboard,
  getTopGainers,
  getTopLosers,
  getMostActive,
} = require('../controllers/dashboardController');

const router = express.Router();

router.get('/market', getMarketDashboard);
router.get('/top-gainers', getTopGainers);
router.get('/top-losers', getTopLosers);
router.get('/most-active', getMostActive);

module.exports = router;
