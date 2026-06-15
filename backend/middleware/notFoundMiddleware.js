const notFoundMiddleware = (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`,
        data: {},
    });
};

module.exports = notFoundMiddleware;
