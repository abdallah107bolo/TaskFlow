import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const ProgressChart = ({ completed, pending }) => {
  const total = completed + pending;
  const data = [
    { name: "Completed", value: completed },
    { name: "Pending", value: pending },
  ];

  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-slate-950/95 p-5 shadow-xl shadow-slate-950/20">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
            Completion split
          </p>
          <h3 className="text-lg font-semibold text-white">
            Progress insights
          </h3>
        </div>
        <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">
          {total} total
        </span>
      </div>
      {!total ? (
        <div className="grid h-40 place-items-center rounded-3xl border border-dashed border-white/10 text-sm text-slate-500">
          Start adding tasks to see insights 📊
        </div>
      ) : (
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={44}
                outerRadius={64}
                dataKey="value"
              >
                <Cell fill="#6366f1" />
                <Cell fill="#22d3ee" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </article>
  );
};

export default ProgressChart;
