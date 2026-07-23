// Standardized Server Response helpers in normal JS

export function sendSuccessResponse(res, body, statusCode = 200) {
  return res.status(statusCode).json({
    isError: false,
    ...body,
  });
}

export function sendErrorResponse(res, body, statusCode = 400) {
  return res.status(statusCode).json({
    isError: true,
    ...body,
  });
}
