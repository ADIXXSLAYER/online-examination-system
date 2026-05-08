import { useAuth } from "../../context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="text-3xl font-bold">Profile</h1>
      <div className="card grid gap-4">
        {Object.entries({ Name: user.name, Email: user.email, Role: user.role, "Roll Number": user.rollNumber || "-", Department: user.department || "-" }).map(([label, value]) => (
          <div key={label} className="grid gap-1 border-b border-slate-100 pb-3 last:border-0">
            <span className="text-sm text-slate-500">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
