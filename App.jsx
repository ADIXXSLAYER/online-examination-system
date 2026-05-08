import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StudentDashboard from "./pages/student/StudentDashboard";
import AvailableExams from "./pages/student/AvailableExams";
import ExamInterface from "./pages/student/ExamInterface";
import ResultsPage from "./pages/student/ResultsPage";
import ProfilePage from "./pages/student/ProfilePage";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import CreateExam from "./pages/teacher/CreateExam";
import AIGenerator from "./pages/teacher/AIGenerator";
import Monitoring from "./pages/teacher/Monitoring";
import Analytics from "./pages/teacher/Analytics";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <AppShell role="student" />
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentDashboard />} />
        <Route path="exams" element={<AvailableExams />} />
        <Route path="exam/:id" element={<ExamInterface />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route
        path="/teacher"
        element={
          <ProtectedRoute role="teacher">
            <AppShell role="teacher" />
          </ProtectedRoute>
        }
      >
        <Route index element={<TeacherDashboard />} />
        <Route path="create-exam" element={<CreateExam />} />
        <Route path="ai-generator" element={<AIGenerator />} />
        <Route path="monitoring" element={<Monitoring />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
