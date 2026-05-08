const Result = require("../models/Result");
const Exam = require("../models/Exam");
const XLSX = require("xlsx");
const PDFDocument = require("pdfkit");

async function myResults(req, res, next) {
  try {
    const results = await Result.find({ student: req.user._id }).populate("exam", "title subject topic totalMarks").sort({ submittedAt: -1 });
    res.json({ results });
  } catch (error) {
    next(error);
  }
}

async function examResults(req, res, next) {
  try {
    const exam = await Exam.findOne({ _id: req.params.examId, createdBy: req.user._id });
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    const results = await Result.find({ exam: exam._id }).populate("student", "name email rollNumber department").sort({ percentage: -1 });
    res.json({ exam, results });
  } catch (error) {
    next(error);
  }
}

async function exportResults(req, res, next) {
  try {
    const exam = await Exam.findOne({ _id: req.params.examId, createdBy: req.user._id });
    if (!exam) return res.status(404).json({ message: "Exam not found" });
    const results = await Result.find({ exam: exam._id }).populate("student", "name email rollNumber department");

    const rows = results.map((result) => ({
      student: result.student.name,
      email: result.student.email,
      rollNumber: result.student.rollNumber,
      score: result.score,
      totalMarks: result.totalMarks,
      percentage: result.percentage,
      warnings: result.warnings,
      submittedAt: result.submittedAt
    }));

    const safeTitle = exam.title.replace(/\s+/g, "_");
    if (req.query.format === "xlsx") {
      const workbook = XLSX.utils.book_new();
      const sheet = XLSX.utils.json_to_sheet(rows);
      XLSX.utils.book_append_sheet(workbook, sheet, "Results");
      const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });
      res.setHeader("Content-Disposition", `attachment; filename="${safeTitle}_results.xlsx"`);
      res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      return res.send(buffer);
    }

    if (req.query.format === "pdf") {
      res.setHeader("Content-Disposition", `attachment; filename="${safeTitle}_results.pdf"`);
      res.setHeader("Content-Type", "application/pdf");
      const doc = new PDFDocument({ margin: 40 });
      doc.pipe(res);
      doc.fontSize(18).text(`${exam.title} Results`);
      doc.moveDown();
      rows.forEach((row, index) => {
        doc.fontSize(11).text(`${index + 1}. ${row.student} (${row.rollNumber || "N/A"}) - ${row.score}/${row.totalMarks} - ${row.percentage}% - Warnings: ${row.warnings}`);
      });
      return doc.end();
    }

    res.json({ filename: `${safeTitle}_results.json`, rows });
  } catch (error) {
    next(error);
  }
}

module.exports = { myResults, examResults, exportResults };
