const { body } = require("express-validator");
const { generateQuestionPaper, sampleQuestions } = require("../services/aiService");

const generateRules = [
  body("topic").trim().notEmpty(),
  body("difficulty").isIn(["Easy", "Medium", "Hard"]),
  body("count").isInt({ min: 1, max: 50 }),
  body("questionType").isIn(["MCQ", "SHORT", "LONG", "MIXED"]),
  body("marks").isInt({ min: 1, max: 20 })
];

async function generatePaper(req, res, next) {
  try {
    const paper = await generateQuestionPaper(req.body);
    res.json({ paper });
  } catch (error) {
    next(error);
  }
}

async function samplePaper(_req, res) {
  res.json({ topic: "Data Structures", difficulty: "Medium", questions: sampleQuestions });
}

module.exports = { generateRules, generatePaper, samplePaper };
