import { Link } from "react-router-dom";
import { ClipboardList, Trophy, Video } from "lucide-react";
import StatCard from "../../components/StatCard";
import { useFetch } from "../../hooks/useFetch";

export default function StudentDashboard() {
  const exams = useFetch("/exams", { exams: [] });
  const results = useFetch("/results/me", { results: [] });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Student Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400">Start published exams, view scores, and review exam history.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Available Exams" value={exams.data.exams.length} />
        <StatCard title="Completed Exams" value={results.data.results.length} tone="green" />
        <StatCard title="Average Score" value={`${average(results.data.results)}%`} tone="amber" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          [ClipboardList, "Available Exams", "Choose an exam and complete the device permission check.", "/student/exams"],
          [Video, "Secure Exam Mode", "Fullscreen mode and proctoring warnings run during the exam.", "/student/exams"],
          [Trophy, "Results", "View score, percentage, warnings, and exam history.", "/student/results"]
        ].map(([Icon, title, text, to]) => (
          <Link to={to} key={title} className="card block hover:border-brand">
            <Icon className="h-7 w-7 text-brand" />
            <h2 className="mt-4 text-lg font-bold">{title}</h2>
            <p className="mt-1 text-sm text-slate-500">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function average(results) {
  if (!results.length) return 0;
  return Math.round(results.reduce((sum, item) => sum + item.percentage, 0) / results.length);
}
