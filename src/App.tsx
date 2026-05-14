import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import TrendChart from "./components/TrendChart";
import { useDashboardData } from "./lib/useDashboardData";

export default function App() {
  const { metrics, trend, loading, error } = useDashboardData();

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header title="Overview" />
        <main className="flex-1 p-6 space-y-6">
          {loading && <p className="text-slate-500">Loading dashboard data…</p>}
          {error && (
            <p className="text-red-600">Couldn't load data: {error.message}</p>
          )}
          {!loading && !error && (
            <>
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {metrics.map((m) => (
                  <StatCard
                    key={m.label}
                    label={m.label}
                    value={m.value}
                    delta={m.delta}
                  />
                ))}
              </section>

              <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-lg font-semibold mb-4">Trend</h2>
                <TrendChart data={trend} />
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
