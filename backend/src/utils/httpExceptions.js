// Custom HttpException system using normal JavaScript functions and constructors (no classes, no TS)

export function HttpException(message, status) {
  if (!(this instanceof HttpException)) {
    return new HttpException(message, status);
  }
  Error.call(this);
  this.status = status;
  this.statusCode = status;
  this.message = message;
  this.response = message;
  this.isHttpException = true;

  if (Error.captureStackTrace) {
    Error.captureStackTrace(this, HttpException);
  }
}

HttpException.prototype = Object.create(Error.prototype);
HttpException.prototype.constructor = HttpException;

export function createHttpExceptionBody(message, error, statusCode) {
  if (!message) {
    return { statusCode, error };
  }
  return typeof message === 'object' && message && !Array.isArray(message)
    ? message
    : { statusCode, error, message };
}

export function BadRequestException(message, error = 'Bad Request') {
  const body = createHttpExceptionBody(message, error, 400);
  return new HttpException(body, 400);
}

export function UnauthorizedException(message, error = 'Unauthorized') {
  const body = createHttpExceptionBody(message, error, 401);
  return new HttpException(body, 401);
}

export function NotFoundException(message, error = 'Not Found') {
  const body = createHttpExceptionBody(message, error, 404);
  return new HttpException(body, 404);
}

export function TooManyRequestsException(message, error = 'Too Many Requests') {
  const body = createHttpExceptionBody(message, error, 429);
  return new HttpException(body, 429);
}

export function InternalServerErrorException(
  message,
  error = 'Internal Server Error'
) {
  const body = createHttpExceptionBody(message, error, 500);
  return new HttpException(body, 500);
}
