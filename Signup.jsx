import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthCard, RoleTabs } from "./Login";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";

export default function Signup() {
  const { signup, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student", rollNumber: "", department: "" });

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const user = await signup(form);
      navigate(`/${user.role}`);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <AuthCard title="Create Account" subtitle="Choose the correct role for dashboard access.">
      <form onSubmit={submit} className="space-y-4">
        <RoleTabs value={form.role} onChange={(role) => setForm({ ...form, role })} />
        <input className="input" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {form.role === "student" && <input className="input" placeholder="Roll number" value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} />}
        <input className="input" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
        {error && <p className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        <button className="btn-primary w-full" disabled={loading}>{loading ? "Creating..." : "Sign up"}</button>
      </form>
    </AuthCard>
  );
}
