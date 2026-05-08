import { Link } from "react-router-dom";
import { Clock, PlayCircle } from "lucide-react";
import { useFetch } from "../../hooks/useFetch";

export default function AvailableExams() {
  const { data, loading, error } = useFetch("/exams", { exams: [] });

  if (loading) return <p>Loading exams...</p>;
  if (error) return <p className="text-rose-600">{error}</p>;

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Available Exams</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {data.exams.map((exam) => (
          <article key={exam._id} className="card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{exam.title}</h2>
                <p className="text-sm text-slate-500">{exam.subject} - {exam.topic} - {exam.difficulty}</p>
              </div>
              <span className="rounded-md bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">{exam.status}</span>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"><Clock className="h-4 w-4" /> {exam.durationMinutes} minutes - {exam.totalMarks} marks</p>
            <Link to={`/student/exam/${exam._id}`} className="btn-primary mt-5"><PlayCircle className="h-4 w-4" /> Start Exam</Link>
          </article>
        ))}
      </div>
      {!data.exams.length && <p className="card text-slate-500">No published exams are available right now.</p>}
    </div>
  );
}
