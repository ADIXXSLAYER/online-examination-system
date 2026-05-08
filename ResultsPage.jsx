import { useFetch } from "../../hooks/useFetch";

export default function ResultsPage() {
  const { data, loading, error } = useFetch("/results/me", { results: [] });
  if (loading) return <p>Loading results...</p>;
  if (error) return <p className="text-rose-600">{error}</p>;

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Results and Exam History</h1>
      <div className="grid gap-4">
        {data.results.map((result) => (
          <article key={result._id} className="card grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-lg font-bold">{result.exam?.title}</h2>
              <p className="text-sm text-slate-500">{result.exam?.subject} - {new Date(result.submittedAt).toLocaleString()}</p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-2xl font-bold text-brand">{result.score}/{result.totalMarks}</p>
              <p className="text-sm text-slate-500">{result.percentage}% - {result.warnings} warnings</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
