const express = require("express");
const validate = require("../middleware/validateMiddleware");
const { protect, authorize } = require("../middleware/authMiddleware");
const { generateRules, generatePaper, samplePaper } = require("../controllers/aiController");

const router = express.Router();

router.get("/sample-paper", samplePaper);
router.post("/generate-paper", protect, authorize("teacher"), generateRules, validate, generatePaper);

module.exports = router;
