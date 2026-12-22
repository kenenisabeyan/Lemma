const errorHandler = (err, req, res, next) => {
  console.error('[Error Handler]:', err.stack || err.message);

  if (err.code === 'P2025') {
    return res.status(404).json({ success: false, message: 'Requested record was not found' });
  }
  if (err.code === 'P2002') {
    return res.status(409).json({ success: false, message: 'A record with this unique identifier already exists' });
  }
  if (err.name === 'MulterError' || (err.message && err.message.startsWith('File upload rejected'))) {
    return res.status(400).json({ success: false, message: err.message });
  }

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
};

module.exports = errorHandler;
