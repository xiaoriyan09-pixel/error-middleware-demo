const express = require("express");
const app = express();

const demoRoutes = require("./routes/demoRoutes");
const errorHandler = require("./middleware/errorHandler");

// Middleware parsing JSON
app.use(express.json());

// Routes
app.use("/", demoRoutes);

// 404 handler (unknown routes)
app.use((req, res, next) => {
  const err = new Error("Route not found");
  err.statusCode = 404;
  next(err);
});

// Error middleware (WAJIB PALING BAWAH)
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
