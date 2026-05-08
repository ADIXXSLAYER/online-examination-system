import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { api } from "../../api/client";
import { useFetch } from "../../hooks/useFetch";

export default function Monitoring() {
  const { data } = useFetch("/exams", { exams: [] });
  const [examId, setExamId] = useState("");
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (!examId) return;
    api.get(`/proctoring/logs/${examId}`).then(({ data }) => setLogs(data.logs));
    const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000");
    socket.emit("join-exam-monitor", examId);
    socket.on("proctoring-event", (log) => setLogs((items) => [log, ...items]));
    return () => {
      socket.emit("leave-exam-monitor", examId);
      socket.disconnect();
    };
  }, [examId]);

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Live Exam Monitoring</h1>
      <select className="input max-w-md" value={examId} onChange={(e) => setExamId(e.target.value)}>
        <option value="">Select exam</option>
        {data.exams.map((exam) => <option key={exam._id} value={exam._id}>{exam.title}</option>)}
      </select>
      <div className="grid gap-3">
        {logs.map((log) => (
          <article key={log._id || `${log.eventType}-${log.createdAt}`} className="card grid gap-2 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-bold">{log.eventType}</h2>
              <p className="text-sm text-slate-500">{log.message}</p>
              <p className="text-sm text-slate-500">{log.student?.name || "Student"} - warning {log.warningCount}</p>
            </div>
            <span className="h-fit rounded-md bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">{log.severity}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
