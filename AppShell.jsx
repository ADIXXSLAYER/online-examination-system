import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { BookOpen, LogOut, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AppShell({ role }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const links =
    role === "teacher"
      ? [
          ["Dashboard", "/teacher"],
          ["Create Exam", "/teacher/create-exam"],
          ["AI Generator", "/teacher/ai-generator"],
          ["Monitoring", "/teacher/monitoring"],
          ["Analytics", "/teacher/analytics"]
        ]
      : [
          ["Dashboard", "/student"],
          ["Available Exams", "/student/exams"],
          ["Results", "/student/results"],
          ["Profile", "/student/profile"]
        ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to={`/${role}`} className="flex items-center gap-2 font-bold">
            <BookOpen className="h-6 w-6 text-brand" />
            ExamGuard AI
          </Link>
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} end className={({ isActive }) => `rounded-md px-3 py-2 ${isActive ? "bg-blue-50 text-brand dark:bg-blue-950" : "text-slate-600 dark:text-slate-300"}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-slate-500 sm:inline">{user?.name}</span>
            <button className="btn-secondary px-3" title="Toggle theme" onClick={() => setDark((value) => !value)}>
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              className="btn-secondary px-3"
              title="Logout"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
