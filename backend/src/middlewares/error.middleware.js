import { ApiError } from "../utils/ApiError.js";

const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = 500;
  let message = "Internal server error.";
  let errors = [];

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
    errors = error.errors;
  } else if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed.";
    errors = Object.values(error.errors || {}).map(
      ({ path, message: detail }) => ({
        path,
        message: detail,
      })
    );
  } else if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid request value.";
  } else if (error.code === 11000) {
    statusCode = 409;
    message = "A record with this value already exists.";
  } else if (error.name === "MulterError") {
    statusCode = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    message =
      error.code === "LIMIT_FILE_SIZE"
        ? "Uploaded file is too large."
        : error.code === "LIMIT_FILE_COUNT"
          ? "Too many files uploaded."
          : "Uploaded file could not be processed.";
  } else if (error.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON request body.";
  } else if (error.type === "entity.too.large") {
    statusCode = 413;
    message = "Request body is too large.";
  }

  if (statusCode >= 500) {
    console.error(error);
  }

  return res.status(statusCode).json({
    statusCode,
    data: null,
    message,
    success: false,
    errors,
  });
};

export { errorHandler };
