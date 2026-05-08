import { useState } from "react";
import { api, getErrorMessage } from "../../api/client";

const emptyQuestion = { text: "", type: "MCQ", options: ["", "", "", ""], correctAnswer: "", marks: 1 };

export default function CreateExam() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "Data Structures Mid Term",
    subject: "Computer Science",
    topic: "Data Structures",
    difficulty: "Medium",
    durationMinutes: 30,
    totalMarks: 10,
    startTime: new Date().toISOString().slice(0, 16),
    endTime: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
    status: "published",
    questions: [{ ...emptyQuestion }]
  });

  function updateQuestion(index, patch) {
    const questions = [...form.questions];
    questions[index] = { ...questions[index], ...patch };
    setForm({ ...form, questions });
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      const payload = {
        ...form,
        startTime: new Date(form.startTime).toISOString(),
        endTime: new Date(form.endTime).toISOString(),
        questions: form.questions.map((question) => ({ ...question, options: question.type === "MCQ" ? question.options : [] }))
      };
      await api.post("/exams", payload);
      setMessage("Exam created successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <h1 className="text-3xl font-bold">Create Exam</h1>
      <div className="card grid gap-4 md:grid-cols-2">
        <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className="input" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <input className="input" placeholder="Topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
        <select className="input" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
          <option>Easy</option><option>Medium</option><option>Hard</option>
        </select>
        <input className="input" type="number" placeholder="Duration" value={form.durationMinutes} onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })} />
        <input className="input" type="number" placeholder="Total marks" value={form.totalMarks} onChange={(e) => setForm({ ...form, totalMarks: Number(e.target.value) })} />
        <input className="input" type="datetime-local" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} />
        <input className="input" type="datetime-local" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} />
      </div>
      <div className="space-y-4">
        {form.questions.map((question, index) => (
          <div className="card" key={index}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-bold">Question {index + 1}</h2>
              <select className="input max-w-36" value={question.type} onChange={(e) => updateQuestion(index, { type: e.target.value })}>
                <option>MCQ</option><option>SHORT</option><option>LONG</option>
              </select>
            </div>
            <input className="input" placeholder="Question text" value={question.text} onChange={(e) => updateQuestion(index, { text: e.target.value })} />
            {question.type === "MCQ" && (
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                {question.options.map((option, optionIndex) => (
                  <input key={optionIndex} className="input" placeholder={`Option ${optionIndex + 1}`} value={option} onChange={(e) => {
                    const options = [...question.options];
                    options[optionIndex] = e.target.value;
                    updateQuestion(index, { options });
                  }} />
                ))}
              </div>
            )}
            <div className="mt-3 grid gap-2 md:grid-cols-[1fr_140px]">
              <input className="input" placeholder="Correct answer" value={question.correctAnswer} onChange={(e) => updateQuestion(index, { correctAnswer: e.target.value })} />
              <input className="input" type="number" min="1" value={question.marks} onChange={(e) => updateQuestion(index, { marks: Number(e.target.value) })} />
            </div>
          </div>
        ))}
      </div>
      {error && <p className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {message && <p className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
      <div className="flex gap-3">
        <button type="button" className="btn-secondary" onClick={() => setForm({ ...form, questions: [...form.questions, { ...emptyQuestion }] })}>Add Question</button>
        <button className="btn-primary">Save Exam</button>
      </div>
    </form>
  );
}
