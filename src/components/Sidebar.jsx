import { LayoutDashboard, ListTodo, CheckCheck, Tags } from "lucide-react";
import clsx from "clsx";

const iconMap = {
  dashboard: LayoutDashboard,
  all: ListTodo,
  completed: CheckCheck,
  categories: Tags,
};

const Sidebar = ({ navItems, activeView, setActiveView }) => (
  <aside className="glass-card flex flex-col rounded-[2rem] border border-white/10 bg-slate-950/90 p-5 shadow-2xl shadow-slate-950/40 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
    <div className="mb-8 flex items-center justify-between gap-3">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">
          Workspace
        </p>
        <h2 className="text-2xl font-semibold text-white">TaskFlow</h2>
      </div>
      <span className="rounded-2xl bg-white/5 px-3 py-2 text-xs text-slate-300">
        Pro
      </span>
    </div>
    <nav className="space-y-2">
      {navItems.map((item) => {
        const Icon = iconMap[item.id];
        return (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={clsx(
              "flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition",
              activeView === item.id
                ? "bg-gradient-to-r from-indigo-500/20 via-slate-900/70 to-cyan-500/20 text-white shadow-inner shadow-slate-950/30"
                : "text-slate-300 hover:bg-white/5 hover:text-white",
            )}
          >
            <Icon size={18} />
            {item.label}
          </button>
        );
      })}
    </nav>
  </aside>
);

export default Sidebar;
