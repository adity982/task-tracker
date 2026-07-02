/**
 * 404 handler for unknown routes
 */
export const notFound = (req, res, next) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
};

/**
 * Centralized error handler.
 * Converts Mongoose validation errors into clean 400 responses
 * so the frontend gets human-readable messages.
 */
export const errorHandler = (err, req, res, next) => {
  // Mongoose schema validation error → 400 with field messages
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join('. ') });
  }

  // Malformed ObjectId that slipped past route checks
  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }

  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
};
