import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, Camera, Mic, Send } from "lucide-react";
import { api, getErrorMessage } from "../../api/client";

export default function ExamInterface() {
  const { id } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [ready, setReady] = useState(false);
  const [warnings, setWarnings] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/exams/${id}`).then(({ data }) => {
      setExam(data.exam);
      setTimeLeft(data.exam.durationMinutes * 60);
    }).catch((err) => setError(getErrorMessage(err)));
  }, [id]);

  useEffect(() => {
    if (!ready || timeLeft <= 0) return;
    const interval = setInterval(() => setTimeLeft((value) => value - 1), 1000);
    return () => clearInterval(interval);
  }, [ready, timeLeft]);

  useEffect(() => {
    if (ready && timeLeft === 0) submit(true);
  }, [ready, timeLeft]);

  useEffect(() => {
    if (!ready) return;
    const handleCheat = (eventType, message) => addWarning(eventType, message);
    const onVisibility = () => document.hidden && handleCheat("TAB_SWITCH", "Student switched tabs or minimized the browser");
    const onBlur = () => handleCheat("WINDOW_BLUR", "Exam window lost focus");
    const onFullscreen = () => !document.fullscreenElement && handleCheat("FULLSCREEN_EXIT", "Student exited fullscreen mode");
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    document.addEventListener("fullscreenchange", onFullscreen);
    const faceTimer = setInterval(() => {
      if (videoRef.current?.readyState < 2) handleCheat("NO_FACE", "No camera frame detected");
    }, 20000);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("fullscreenchange", onFullscreen);
      clearInterval(faceTimer);
    };
  }, [ready, warnings]);

  async function prepareExam() {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      await document.documentElement.requestFullscreen?.();
      setReady(true);
    } catch {
      setError("Camera, microphone, and fullscreen permission are required before starting the exam.");
    }
  }

  async function addWarning(eventType, message) {
    const next = warnings + 1;
    setWarnings(next);
    await api.post("/proctoring/logs", { examId: id, eventType, message, warningCount: next, severity: next >= 3 ? "high" : "medium" }).catch(() => {});
    if (next >= 3) submit(true);
  }

  async function submit(autoSubmitted = false) {
    if (submitting) return;
    setSubmitting(true);
    try {
      await api.post(`/exams/${id}/submit`, { answers, warnings, autoSubmitted });
      navigate("/student/results");
    } catch (err) {
      setError(getErrorMessage(err));
      setSubmitting(false);
    }
  }

  if (error && !exam) return <p className="text-rose-600">{error}</p>;
  if (!exam) return <p>Loading exam...</p>;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <section className="space-y-4">
        <div className="card flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{exam.title}</h1>
            <p className="text-sm text-slate-500">{exam.subject} - {exam.topic}</p>
          </div>
          <div className="rounded-md bg-slate-100 px-3 py-2 font-mono text-lg font-bold dark:bg-slate-800">{formatTime(timeLeft)}</div>
        </div>
        {!ready ? (
          <div className="card">
            <h2 className="text-xl font-bold">Permission Check</h2>
            <p className="mt-2 text-sm text-slate-500">Camera, microphone, and fullscreen mode are compulsory for this exam.</p>
            {error && <p className="mt-3 rounded-md bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
            <button onClick={prepareExam} className="btn-primary mt-5"><Camera className="h-4 w-4" /> Enable Camera, Mic and Fullscreen</button>
          </div>
        ) : (
          exam.questions.map((question, index) => (
            <div key={question._id} className="card">
              <h2 className="font-bold">{index + 1}. {question.text}</h2>
              {question.type === "MCQ" ? (
                <div className="mt-3 grid gap-2">
                  {question.options.map((option) => (
                    <label key={option} className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 p-3 dark:border-slate-700">
                      <input type="radio" name={question._id} value={option} checked={answers[question._id] === option} onChange={(e) => setAnswers({ ...answers, [question._id]: e.target.value })} />
                      {option}
                    </label>
                  ))}
                </div>
              ) : (
                <textarea className="input mt-3 min-h-28" placeholder="Write your answer" value={answers[question._id] || ""} onChange={(e) => setAnswers({ ...answers, [question._id]: e.target.value })} />
              )}
            </div>
          ))
        )}
      </section>
      <aside className="space-y-4">
        <div className="card">
          <video ref={videoRef} autoPlay muted playsInline className="aspect-video w-full rounded-md bg-slate-900" />
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <span className="flex items-center gap-2"><Camera className="h-4 w-4 text-emerald-600" /> Camera</span>
            <span className="flex items-center gap-2"><Mic className="h-4 w-4 text-emerald-600" /> Mic</span>
          </div>
        </div>
        <div className="card">
          <p className="flex items-center gap-2 font-bold"><AlertTriangle className="h-5 w-5 text-amber" /> Warnings: {warnings}/3</p>
          <p className="mt-2 text-sm text-slate-500">Auto-submit runs after 3 warnings.</p>
          {ready && <button onClick={() => submit(false)} className="btn-primary mt-4 w-full"><Send className="h-4 w-4" /> Submit Exam</button>}
        </div>
      </aside>
    </div>
  );
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = Math.max(seconds % 60, 0).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}
