const ApiError = require('../utils/ApiError');

const validateRequest = (schema) => (req, _res, next) => {
  const parseResult = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });

  if (!parseResult.success) {
    const message = parseResult.error.issues.map((issue) => issue.message).join(', ');
    throw new ApiError(400, message || 'Validation failed');
  }

  next();
};

module.exports = validateRequest;
