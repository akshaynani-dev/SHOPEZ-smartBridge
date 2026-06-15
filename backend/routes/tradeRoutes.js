const express = require('express');
const { buyStock, sellStock } = require('../controllers/tradeController');
const authMiddleware = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { tradeSchema } = require('../validators/tradeValidator');

const router = express.Router();

router.post('/buy', authMiddleware, validateRequest(tradeSchema), buyStock);
router.post('/sell', authMiddleware, validateRequest(tradeSchema), sellStock);

module.exports = router;
