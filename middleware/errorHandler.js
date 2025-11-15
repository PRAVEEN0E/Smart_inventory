const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err.message);

  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: err.message,
      timestamp: new Date().toISOString(),
    });
  }

  return res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
    timestamp: new Date().toISOString(),
  });
};

module.exports = errorHandler;
