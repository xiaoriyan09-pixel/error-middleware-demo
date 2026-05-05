const express = require("express");
const router = express.Router();
const AppError = require("../utils/AppError");

// ✅ Success route
router.get("/success", (req, res) => {
  res.json({
    success: true,
    message: "API is working fine",
  });
});

// ❌ Generic error
router.get("/error", (req, res, next) => {
  next(new Error("This is a generic error"));
});

// ❌ Custom error (400)
router.get("/custom-error", (req, res, next) => {
  next(new AppError("Invalid input data", 400));
});

// ❌ Simulasi JSON error
router.post("/json-error", (req, res, next) => {
  try {
    // paksa error jika body kosong
    if (!req.body.name) {
      throw new AppError("Name is required", 400);
    }

    res.json({
      success: true,
      message: "Data received",
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
