import { Download } from "lucide-react";
import { api } from "../../api/client";
import { useFetch } from "../../hooks/useFetch";

export default function Analytics() {
  const { data, loading, error } = useFetch("/exams/teacher/stats", { results: [], average: 0 });
  if (loading) return <p>Loading analytics...</p>;
  if (error) return <p className="text-rose-600">{error}</p>;

  async function exportFile(examId, format) {
    if (format === "json") {
      const { data } = await api.get(`/results/exam/${examId}/export`);
      const blob = new Blob([JSON.stringify(data.rows, null, 2)], { type: "application/json" });
      downloadBlob(blob, data.filename);
      return;
    }
    const response = await api.get(`/results/exam/${examId}/export?format=${format}`, { responseType: "blob" });
    downloadBlob(response.data, `results.${format === "xlsx" ? "xlsx" : "pdf"}`);
  }

  function downloadBlob(blobData, filename) {
    const blob = blobData instanceof Blob ? blobData : new Blob([blobData]);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Results Analytics</h1>
      <div className="card">
        <h2 className="text-xl font-bold">Performance Distribution</h2>
        <div className="mt-4 grid gap-3">
          {data.results.map((result) => (
            <div key={result._id}>
              <div className="mb-1 flex justify-between text-sm">
                <span>{result.student?.name} - {result.exam?.title}</span>
                <span>{result.percentage}%</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-3 rounded-full bg-brand" style={{ width: `${result.percentage}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead><tr className="border-b"><th className="py-3">Student</th><th>Exam</th><th>Score</th><th>Warnings</th><th>Export</th></tr></thead>
          <tbody>
            {data.results.map((result) => (
              <tr key={result._id} className="border-b border-slate-100">
                <td className="py-3">{result.student?.name}</td>
                <td>{result.exam?.title}</td>
                <td>{result.score}/{result.totalMarks} ({result.percentage}%)</td>
                <td>{result.warnings}</td>
                <td className="flex gap-2 py-2">
                  <button className="btn-secondary px-3" title="Export Excel" onClick={() => exportFile(result.exam?._id, "xlsx")}><Download className="h-4 w-4" /> XLSX</button>
                  <button className="btn-secondary px-3" title="Export PDF" onClick={() => exportFile(result.exam?._id, "pdf")}><Download className="h-4 w-4" /> PDF</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
