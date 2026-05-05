import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const LoginPage = ({ onLogin }) => {
  const [name, setName] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    onLogin(name.trim());
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-6 py-10 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_20%),_radial-gradient(circle_at_85_10%,_rgba(56,189,248,0.14),_transparent_18%)]" />
      <div className="absolute left-0 top-24 h-80 w-80 rounded-full bg-indigo-500/12 blur-3xl" />
      <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-cyan-500/12 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="glass-card flex min-h-[520px] flex-col justify-between overflow-hidden rounded-[2.5rem] border border-white/10 p-10 shadow-2xl shadow-slate-950/30">
          <div className="max-w-2xl space-y-10">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-200 shadow-sm shadow-cyan-500/10">
                TaskFlow Pro
              </span>
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-lg shadow-cyan-500/20">
                <Sparkles size={28} />
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Build a calm, high-velocity workday.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-300">
                A premium task workspace designed for focus, clarity, and fast
                execution.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Instant setup", value: "Zero friction" },
                { label: "Visible progress", value: "Always in view" },
                { label: "Clear focus", value: "Fewer distractions" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-5 text-sm shadow-sm shadow-slate-950/20"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-inner shadow-slate-950/20">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                Workspace snapshot
              </p>
              <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
                Ready to go
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/95 p-4">
                <p className="text-sm text-slate-400">Tasks today</p>
                <p className="mt-3 text-2xl font-semibold text-white">16</p>
                <p className="mt-2 text-xs text-slate-500">
                  High-priority focus
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/95 p-4">
                <p className="text-sm text-slate-400">Completion</p>
                <div className="mt-4 rounded-full bg-slate-900/90 p-1">
                  <div className="h-2 w-3/5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  65% of today’s goals
                </p>
              </div>
            </div>
          </div>
        </section>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card z-10 w-full rounded-[2rem] border border-white/10 p-8 shadow-2xl shadow-slate-950/40"
        >
          <div className="mb-6 space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-lg shadow-cyan-500/20">
              <Sparkles />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/90">
                Your workspace awaits
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Start your first flow.
              </h2>
            </div>
            <p className="text-sm text-slate-400">
              Enter your name to begin the focused experience.
            </p>
          </div>

          <label className="mb-6 block space-y-3">
            <span className="text-sm font-medium uppercase tracking-[0.18em] text-slate-400">
              What should we call you?
            </span>
            <input
              className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-base text-slate-100 outline-none transition duration-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              placeholder="Sophie, Alex, or The design team"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <button
            type="submit"
            className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-5 py-4 text-base font-semibold text-white shadow-xl shadow-cyan-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-cyan-400/30 active:scale-[0.98]"
          >
            <span className="absolute inset-0 bg-white/10 opacity-0 transition duration-300 group-hover:opacity-100" />
            <span className="relative flex items-center gap-3">
              Continue to your workspace
              <CheckCircle2 size={18} />
            </span>
          </button>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["No password", "Instant access", "Ready in seconds"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-center text-xs text-slate-300"
                >
                  {item}
                </div>
              ),
            )}
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            One tap and your premium task flow begins.
          </p>
        </motion.form>
      </div>
    </div>
  );
};

export default LoginPage;
