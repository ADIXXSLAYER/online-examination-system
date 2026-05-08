export default function StatCard({ title, value, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-200",
    green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-200",
    rose: "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-200"
  };
  return (
    <div className="card">
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <p className={`mt-3 inline-flex rounded-md px-3 py-1 text-3xl font-bold ${tones[tone]}`}>{value}</p>
    </div>
  );
}
