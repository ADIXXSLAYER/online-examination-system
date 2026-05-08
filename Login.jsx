import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "teacher@example.com", password: "password123", role: "teacher" });
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const user = await login(form);
      navigate(`/${user.role}`);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <AuthCard title="Login" subtitle="Use teacher@example.com or student@example.com after seeding.">
      <form onSubmit={submit} className="space-y-4">
        <RoleTabs value={form.role} onChange={(role) => setForm({ ...form, role, email: role === "teacher" ? "teacher@example.com" : "student@example.com" })} />
        <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        <button className="btn-primary w-full" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
        <p className="text-center text-sm text-slate-500">New user? <Link className="font-semibold text-brand" to="/signup">Create account</Link></p>
      </form>
    </AuthCard>
  );
}

export function AuthCard({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
        <Link to="/" className="text-sm font-semibold text-brand">ExamGuard AI</Link>
        <h1 className="mt-5 text-3xl font-bold">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

export function RoleTabs({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 rounded-md bg-slate-100 p-1">
      {["teacher", "student"].map((role) => (
        <button key={role} type="button" onClick={() => onChange(role)} className={`rounded-md px-3 py-2 text-sm font-semibold capitalize ${value === role ? "bg-white text-brand shadow-sm" : "text-slate-600"}`}>
          {role}
        </button>
      ))}
    </div>
  );
}
