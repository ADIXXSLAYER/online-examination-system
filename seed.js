require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Exam = require("../models/Exam");
const Result = require("../models/Result");
const ProctoringLog = require("../models/ProctoringLog");
const { sampleQuestions } = require("../services/aiService");

async function seed() {
  await connectDB();
  await Promise.all([User.deleteMany(), Exam.deleteMany(), Result.deleteMany(), ProctoringLog.deleteMany()]);

  const teacher = await User.create({
    name: "Dr. Priya Sharma",
    email: "teacher@example.com",
    password: "password123",
    role: "teacher",
    department: "Computer Science"
  });

  const student = await User.create({
    name: "Aarav Kumar",
    email: "student@example.com",
    password: "password123",
    role: "student",
    rollNumber: "CSE2026001",
    department: "Computer Science"
  });

  const completedStudent = await User.create({
    name: "Meera Nair",
    email: "meera@example.com",
    password: "password123",
    role: "student",
    rollNumber: "CSE2026002",
    department: "Computer Science"
  });

  const exam = await Exam.create({
    title: "Data Structures Mid Term",
    subject: "Computer Science",
    topic: "Data Structures",
    difficulty: "Medium",
    durationMinutes: 30,
    totalMarks: 9,
    startTime: new Date(Date.now() - 60 * 60 * 1000),
    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    status: "published",
    questions: sampleQuestions,
    createdBy: teacher._id
  });

  await Result.create({
    exam: exam._id,
    student: completedStudent._id,
    answers: [],
    score: 7,
    totalMarks: 9,
    percentage: 78,
    warnings: 1
  });

  console.log("Seed completed");
  console.log("Teacher: teacher@example.com / password123");
  console.log("Student: student@example.com / password123");
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
