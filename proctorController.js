const ProctoringLog = require("../models/ProctoringLog");
const { emitProctoringEvent } = require("../services/socketService");

async function createLog(req, res, next) {
  try {
    const log = await ProctoringLog.create({
      exam: req.body.examId,
      student: req.user._id,
      eventType: req.body.eventType,
      message: req.body.message,
      severity: req.body.severity || "medium",
      warningCount: req.body.warningCount || 0,
      metadata: req.body.metadata || {}
    });

    emitProctoringEvent(String(req.body.examId), log);
    res.status(201).json({ log });
  } catch (error) {
    next(error);
  }
}

async function getLogs(req, res, next) {
  try {
    const logs = await ProctoringLog.find({ exam: req.params.examId }).populate("student", "name rollNumber department").sort({ createdAt: -1 });
    res.json({ logs });
  } catch (error) {
    next(error);
  }
}

module.exports = { createLog, getLogs };
