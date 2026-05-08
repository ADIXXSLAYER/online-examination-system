const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validateMiddleware");
const { protect } = require("../middleware/authMiddleware");
const { registerRules, loginRules, register, login, forgotPassword, resetPassword, me } = require("../controllers/authController");

const router = express.Router();

router.post("/register", registerRules, validate, register);
router.post("/login", loginRules, validate, login);
router.post("/forgot-password", body("email").isEmail().normalizeEmail(), validate, forgotPassword);
router.post("/reset-password", body("token").notEmpty(), body("password").isLength({ min: 6 }), validate, resetPassword);
router.get("/me", protect, me);

module.exports = router;
