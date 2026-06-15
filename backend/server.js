require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { startStockPricePolling } = require('./services/stockPriceService');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;

const bootstrap = async () => {
  await connectDB();

  app.listen(PORT, () => {
    logger.info(`Backend server running on port ${PORT}`);
  });

  startStockPricePolling();
};

bootstrap().catch((error) => {
  logger.error('Failed to start server', error);
  process.exit(1);
});
