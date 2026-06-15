const express = require('express');
const {
  getStocks,
  getStockById,
  createStock,
  updateStock,
  deleteStock,
} = require('../controllers/stockController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { stockCreateSchema, stockUpdateSchema } = require('../validators/stockValidator');

const router = express.Router();

router.get('/', getStocks);
router.get('/:id', getStockById);
router.post('/', authMiddleware, adminMiddleware, validateRequest(stockCreateSchema), createStock);
router.put('/:id', authMiddleware, adminMiddleware, validateRequest(stockUpdateSchema), updateStock);
router.delete('/:id', authMiddleware, adminMiddleware, deleteStock);

module.exports = router;
