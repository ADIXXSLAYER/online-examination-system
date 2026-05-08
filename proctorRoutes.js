const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validateMiddleware");
const { protect, authorize } = require("../middleware/authMiddleware");
const { createLog, getLogs } = require("../controllers/proctorController");

const router = express.Router();

router.use(protect);
router.post(
  "/logs",
  authorize("student"),
  body("examId").notEmpty(),
  body("eventType").notEmpty(),
  body("message").trim().notEmpty(),
  validate,
  createLog
);
router.get("/logs/:examId", authorize("teacher"), getLogs);

module.exports = router;
