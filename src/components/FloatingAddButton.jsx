import { Plus } from "lucide-react";

const FloatingAddButton = ({ onClick }) => (
  <div className="group fixed bottom-6 right-6 z-30">
    <span className="pointer-events-none absolute -top-10 right-1/2 translate-x-1/2 rounded-2xl bg-slate-950/95 px-3 py-2 text-xs text-slate-300 shadow-lg shadow-slate-950/40 opacity-0 transition duration-300 group-hover:opacity-100">
      Add task
    </span>
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-2xl shadow-cyan-500/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/40"
    >
      <Plus size={18} />
      Add Task
    </button>
  </div>
);

export default FloatingAddButton;
