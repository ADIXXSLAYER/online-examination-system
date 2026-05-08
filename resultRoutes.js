const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { myResults, examResults, exportResults } = require("../controllers/resultController");

const router = express.Router();

router.use(protect);
router.get("/me", authorize("student"), myResults);
router.get("/exam/:examId", authorize("teacher"), examResults);
router.get("/exam/:examId/export", authorize("teacher"), exportResults);

module.exports = router;
