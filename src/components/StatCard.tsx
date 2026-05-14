interface StatCardProps {
  label: string;
  value: string | number;
  delta?: number;
}

export default function StatCard({ label, value, delta }: StatCardProps) {
  const positive = (delta ?? 0) >= 0;
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      {delta !== undefined && (
        <div
          className={
            "mt-1 text-sm " + (positive ? "text-emerald-600" : "text-red-600")
          }
        >
          {positive ? "▲" : "▼"} {Math.abs(delta).toFixed(1)}%
        </div>
      )}
    </div>
  );
}
