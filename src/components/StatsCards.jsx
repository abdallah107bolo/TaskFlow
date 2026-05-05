import { CheckCheck, CircleDashed, ListTodo } from "lucide-react";

const StatCard = ({ label, value, subtext, icon: Icon, color }) => (
  <article className="rounded-[1.75rem] border border-white/10 bg-slate-950/95 p-5 shadow-xl shadow-slate-950/20 transition hover:-translate-y-0.5 hover:shadow-2xl">
    <div className="mb-4 flex items-center justify-between gap-3">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
          {label}
        </p>
        <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
      </div>
      <span
        className={`grid h-12 w-12 place-items-center rounded-3xl ${color}`}
      >
        <Icon size={18} />
      </span>
    </div>
    <p className="text-sm text-slate-400">{subtext}</p>
  </article>
);

const StatsCards = ({ total, completed, pending, addedToday = 0 }) => (
  <div className="grid gap-4 lg:grid-cols-3">
    <StatCard
      label="Total tasks"
      value={total}
      subtext={`+${addedToday} added today`}
      icon={ListTodo}
      color="bg-gradient-to-br from-indigo-500 to-cyan-500 text-white"
    />
    <StatCard
      label="Completed tasks"
      value={completed}
      subtext={`${completed} done so far`}
      icon={CheckCheck}
      color="bg-gradient-to-br from-emerald-500 to-teal-400 text-white"
    />
    <StatCard
      label="Pending tasks"
      value={pending}
      subtext={pending ? "Needs focus" : "All clear"}
      icon={CircleDashed}
      color="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white"
    />
  </div>
);

export default StatsCards;
