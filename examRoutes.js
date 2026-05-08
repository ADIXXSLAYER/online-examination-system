const express = require("express");
const validate = require("../middleware/validateMiddleware");
const { protect, authorize } = require("../middleware/authMiddleware");
const {
  examRules,
  createExam,
  listExams,
  getExam,
  updateExam,
  deleteExam,
  submitExam,
  getTeacherStats
} = require("../controllers/examController");

const router = express.Router();

router.use(protect);
router.get("/", listExams);
router.get("/teacher/stats", authorize("teacher"), getTeacherStats);
router.post("/", authorize("teacher"), examRules, validate, createExam);
router.get("/:id", getExam);
router.put("/:id", authorize("teacher"), updateExam);
router.delete("/:id", authorize("teacher"), deleteExam);
router.post("/:id/submit", authorize("student"), submitExam);

module.exports = router;
