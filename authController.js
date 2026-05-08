const crypto = require("crypto");
const { body } = require("express-validator");
const User = require("../models/User");
const { signToken } = require("../utils/token");

const registerRules = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("role").isIn(["teacher", "student"]).withMessage("Role must be teacher or student")
];

const loginRules = [
  body("email").isEmail().normalizeEmail(),
  body("password").notEmpty(),
  body("role").isIn(["teacher", "student"])
];

async function register(req, res, next) {
  try {
    const { name, email, password, role, rollNumber, department, phone } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ message: "Email already registered" });

    const user = await User.create({ name, email, password, role, rollNumber, department, phone });
    res.status(201).json({
      token: signToken(user),
      user: sanitizeUser(user)
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || user.role !== role || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid credentials for selected role" });
    }

    res.json({ token: signToken(user), user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
}

async function forgotPassword(req, res, next) {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.json({ message: "If the email exists, a reset token has been generated" });

    const resetToken = crypto.randomBytes(24).toString("hex");
    user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
    await user.save({ validateBeforeSave: false });

    res.json({
      message: "Password reset token generated. In production, send this by email.",
      resetToken
    });
  } catch (error) {
    next(error);
  }
}

async function resetPassword(req, res, next) {
  try {
    const hashedToken = crypto.createHash("sha256").update(req.body.token).digest("hex");
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) return res.status(400).json({ message: "Invalid or expired reset token" });
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ token: signToken(user), user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
}

async function me(req, res) {
  res.json({ user: sanitizeUser(req.user) });
}

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    rollNumber: user.rollNumber,
    department: user.department,
    phone: user.phone
  };
}

module.exports = { registerRules, loginRules, register, login, forgotPassword, resetPassword, me };
