module.exports = (err, req, res, next) => {
  console.error("ERROR LOG:", err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Handle JSON parsing error
  if (err.name === "SyntaxError" && err.status === 400) {
    statusCode = 400;
    message = "Invalid JSON format";
  }

  // Response berbeda untuk development vs production
  if (process.env.NODE_ENV === "development") {
    return res.status(statusCode).json({
      success: false,
      message,
      stack: err.stack, // hanya muncul di dev
    });
  }

  // Production (AMAN)
  res.status(statusCode).json({
    success: false,
    message,
  });
};
