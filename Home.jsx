import { Link } from "react-router-dom";
import { Camera, ShieldCheck, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="bg-[linear-gradient(120deg,#e0f2fe,#f8fafc_48%,#dcfce7)]">
        <div className="mx-auto grid min-h-[78vh] max-w-7xl content-center gap-8 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-md bg-white px-3 py-1 text-sm font-semibold text-brand shadow-sm">College final-year project</p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">AI-Powered Online Examination System</h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Secure exams, automated question paper generation, real-time anti-cheating logs, dashboards, analytics, and role-based access for teachers and students.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/login" className="btn-primary">Login</Link>
              <Link to="/signup" className="btn-secondary">Create Account</Link>
            </div>
          </div>
          <div className="grid gap-4">
            {[
              [ShieldCheck, "JWT + role security", "Protected teacher and student workflows with sanitized API input."],
              [Camera, "Webcam and microphone gate", "Students must enable camera, microphone, and fullscreen before starting."],
              [Sparkles, "AI paper generator", "Generate MCQ, short, and long-answer papers by topic and difficulty."]
            ].map(([Icon, title, text]) => (
              <div key={title} className="rounded-lg border border-white bg-white/80 p-5 shadow-soft backdrop-blur">
                <Icon className="mb-3 h-7 w-7 text-brand" />
                <h2 className="text-lg font-bold">{title}</h2>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
