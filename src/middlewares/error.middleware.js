import mongoose from 'mongoose';
import { ApiError } from '../utils/api-error.js';

// Turns any thrown error into an ApiError so every response has the same shape.
const toApiError = (err) => {
  if (err instanceof ApiError) {
    return err;
  }

  // Bad ObjectId in a route param, e.g. /posts/not-an-id
  if (err instanceof mongoose.Error.CastError) {
    return new ApiError(400, `Invalid ${err.path}: ${err.value}`);
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => ({ [e.path]: e.message }));
    return new ApiError(422, 'Received data is not valid', errors);
  }

  // body-parser errors (malformed JSON, body too large) carry their own 4xx status
  const status = err.status || err.statusCode;
  if (status >= 400 && status < 500) {
    return new ApiError(status, err.message);
  }

  return new ApiError(500, 'Internal server error');
};

// Catches requests that matched no route; Express would otherwise send an HTML page.
const notFoundHandler = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

// Must keep all four arguments so Express treats it as an error handler.
const errorHandler = (err, req, res, next) => {
  const apiError = toApiError(err);

  if (apiError.statusCode >= 500) {
    console.error(err);
  }

  res.status(apiError.statusCode).json({
    statusCode: apiError.statusCode,
    data: null,
    message: apiError.message,
    success: false,
    errors: apiError.errors,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export { notFoundHandler, errorHandler };
