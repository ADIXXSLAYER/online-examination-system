import { Link } from "react-router-dom";
import { BarChart3, FilePlus2, Radio, Sparkles } from "lucide-react";
import StatCard from "../../components/StatCard";
import { useFetch } from "../../hooks/useFetch";

export default function TeacherDashboard() {
  const { data, loading } = useFetch("/exams/teacher/stats", { totalExams: 0, totalSubmissions: 0, average: 0, results: [] });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400">Create exams, generate papers, monitor submissions, and analyze performance.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Exams" value={loading ? "..." : data.totalExams} />
        <StatCard title="Submissions" value={loading ? "..." : data.totalSubmissions} tone="green" />
        <StatCard title="Average Result" value={`${loading ? "..." : data.average}%`} tone="amber" />
      </div>
      <div className="grid gap-4 lg:grid-cols-4">
        {[
          [FilePlus2, "Create Exam", "/teacher/create-exam"],
          [Sparkles, "AI Generator", "/teacher/ai-generator"],
          [Radio, "Live Monitoring", "/teacher/monitoring"],
          [BarChart3, "Analytics", "/teacher/analytics"]
        ].map(([Icon, title, to]) => (
          <Link key={title} to={to} className="card block hover:border-brand">
            <Icon className="h-7 w-7 text-brand" />
            <h2 className="mt-4 font-bold">{title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
