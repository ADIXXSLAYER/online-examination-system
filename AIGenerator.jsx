import { useState } from "react";
import { Sparkles } from "lucide-react";
import { api, getErrorMessage } from "../../api/client";

export default function AIGenerator() {
  const [form, setForm] = useState({ topic: "Data Structures", difficulty: "Medium", count: 5, questionType: "MCQ", marks: 2 });
  const [paper, setPaper] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/ai/generate-paper", form);
      setPaper(data.paper);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
      <form onSubmit={generate} className="card h-fit space-y-4">
        <h1 className="text-2xl font-bold">AI Paper Generator</h1>
        <input className="input" placeholder="Topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
        <select className="input" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
          <option>Easy</option><option>Medium</option><option>Hard</option>
        </select>
        <input className="input" type="number" min="1" max="50" value={form.count} onChange={(e) => setForm({ ...form, count: Number(e.target.value) })} />
        <select className="input" value={form.questionType} onChange={(e) => setForm({ ...form, questionType: e.target.value })}>
          <option>MCQ</option><option>SHORT</option><option>LONG</option><option>MIXED</option>
        </select>
        <input className="input" type="number" min="1" value={form.marks} onChange={(e) => setForm({ ...form, marks: Number(e.target.value) })} />
        {error && <p className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        <button className="btn-primary w-full" disabled={loading}><Sparkles className="h-4 w-4" /> {loading ? "Generating..." : "Generate Paper"}</button>
      </form>
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Generated Paper</h2>
        {(paper?.questions || []).map((question, index) => (
          <article key={index} className="card">
            <h3 className="font-bold">{index + 1}. {question.text}</h3>
            {question.options?.length > 0 && <ul className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300">{question.options.map((option) => <li key={option}>- {option}</li>)}</ul>}
            <p className="mt-3 text-sm"><span className="font-semibold">Answer:</span> {question.correctAnswer}</p>
            <p className="text-sm text-slate-500">Marks: {question.marks}</p>
          </article>
        ))}
        {!paper && <p className="card text-slate-500">Generate a paper to preview questions, options, answers, and marks distribution.</p>}
      </section>
    </div>
  );
}
