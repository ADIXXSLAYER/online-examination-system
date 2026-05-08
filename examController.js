const { body } = require("express-validator");
const Exam = require("../models/Exam");
const Result = require("../models/Result");

const examRules = [
  body("title").trim().notEmpty(),
  body("subject").trim().notEmpty(),
  body("topic").trim().notEmpty(),
  body("durationMinutes").isInt({ min: 1 }),
  body("totalMarks").isInt({ min: 1 }),
  body("startTime").isISO8601(),
  body("endTime").isISO8601()
];

async function createExam(req, res, next) {
  try {
    const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ exam });
  } catch (error) {
    next(error);
  }
}

async function listExams(req, res, next) {
  try {
    const filter = req.user.role === "teacher" ? { createdBy: req.user._id } : { status: "published", endTime: { $gte: new Date() } };
    const exams = await Exam.find(filter).select(req.user.role === "student" ? "-questions.correctAnswer" : "").sort({ startTime: 1 });
    res.json({ exams });
  } catch (error) {
    next(error);
  }
}

async function getExam(req, res, next) {
  try {
    const projection = req.user.role === "student" ? "-questions.correctAnswer" : "";
    const filter =
      req.user.role === "teacher"
        ? { _id: req.params.id, createdBy: req.user._id }
        : { _id: req.params.id, status: "published", endTime: { $gte: new Date() } };
    const exam = await Exam.findOne(filter).select(projection);
    if (!exam) return res.status(404).json({ message: "Exam not found" });
    res.json({ exam });
  } catch (error) {
    next(error);
  }
}

async function updateExam(req, res, next) {
  try {
    const exam = await Exam.findOneAndUpdate({ _id: req.params.id, createdBy: req.user._id }, req.body, {
      new: true,
      runValidators: true
    });
    if (!exam) return res.status(404).json({ message: "Exam not found" });
    res.json({ exam });
  } catch (error) {
    next(error);
  }
}

async function deleteExam(req, res, next) {
  try {
    const exam = await Exam.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id });
    if (!exam) return res.status(404).json({ message: "Exam not found" });
    res.json({ message: "Exam deleted" });
  } catch (error) {
    next(error);
  }
}

async function submitExam(req, res, next) {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ message: "Exam not found" });
    if (exam.status !== "published" || exam.endTime < new Date()) {
      return res.status(400).json({ message: "Exam is not currently available for submission" });
    }

    const existing = await Result.findOne({ exam: exam._id, student: req.user._id });
    if (existing) return res.status(409).json({ message: "Exam already submitted" });

    const submittedAnswers = req.body.answers || {};
    let score = 0;
    const answers = exam.questions.map((question) => {
      const studentAnswer = String(submittedAnswers[question._id] || "").trim();
      const isCorrect = question.type === "MCQ" && studentAnswer.toLowerCase() === question.correctAnswer.trim().toLowerCase();
      const marksAwarded = isCorrect ? question.marks : 0;
      score += marksAwarded;
      return { questionId: question._id, answer: studentAnswer, isCorrect, marksAwarded };
    });

    const result = await Result.create({
      exam: exam._id,
      student: req.user._id,
      answers,
      score,
      totalMarks: exam.totalMarks,
      percentage: Math.round((score / exam.totalMarks) * 100),
      warnings: req.body.warnings || 0,
      autoSubmitted: Boolean(req.body.autoSubmitted)
    });

    res.status(201).json({ result });
  } catch (error) {
    next(error);
  }
}

async function getTeacherStats(req, res, next) {
  try {
    const exams = await Exam.find({ createdBy: req.user._id }).select("_id title");
    const examIds = exams.map((exam) => exam._id);
    const results = await Result.find({ exam: { $in: examIds } }).populate("student", "name rollNumber department").populate("exam", "title subject");
    const average = results.length ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length) : 0;
    res.json({ totalExams: exams.length, totalSubmissions: results.length, average, results });
  } catch (error) {
    next(error);
  }
}

module.exports = { examRules, createExam, listExams, getExam, updateExam, deleteExam, submitExam, getTeacherStats };
