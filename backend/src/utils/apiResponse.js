function success(res, statusCode, message, data = {}) {
  return res.status(statusCode).json({
    success: true,
    message,
    ...data
  });
}

function failure(res, statusCode, message, data = {}) {
  return res.status(statusCode).json({
    success: false,
    message,
    ...data
  });
}

module.exports = { success, failure };
