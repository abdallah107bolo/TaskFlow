import { LogOut, Moon, Search, Sparkles, Sun } from "lucide-react";
import { getInitials } from "../utils/helpers";

const TopBar = ({
  username,
  search,
  onSearch,
  darkMode,
  onDarkMode,
  onLogout,
  searching,
}) => (
  <header className="glass-card mb-5 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-950/95 p-5 shadow-2xl shadow-slate-950/30 md:flex-row md:items-center md:justify-between">
    <div className="flex items-center gap-4">
      <button className="grid h-12 w-12 place-items-center rounded-3xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5">
        <span>{getInitials(username)}</span>
      </button>
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">
          Good to see you
        </p>
        <h1 className="text-2xl font-semibold text-white">{username}</h1>
      </div>
    </div>
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
      <label className="relative min-w-[220px] flex-1">
        <Search
          size={16}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search tasks..."
          className="w-full rounded-3xl border border-slate-800 bg-slate-900/90 px-12 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
        />
        {searching && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-cyan-300">
            Searching...
          </span>
        )}
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => onDarkMode(!darkMode)}
          className="rounded-3xl border border-slate-800 bg-slate-900/90 p-3 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-200 transition hover:border-rose-400 hover:text-rose-300"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  </header>
);

export default TopBar;
