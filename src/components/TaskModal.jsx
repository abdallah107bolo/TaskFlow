import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EMPTY_TASK, PRIORITIES } from "../utils/constants";
import { getDateOffsetISO } from "../utils/helpers";

const TaskModal = ({ isOpen, onClose, onSubmit, task }) => {
  const [form, setForm] = useState(EMPTY_TASK);

  useEffect(() => {
    setForm(task || EMPTY_TASK);
  }, [task]);

  const update = (key, value) =>
    setForm((state) => ({ ...state, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      category: form.category.trim(),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 grid place-items-center bg-slate-950/85 p-4"
          onClick={onClose}
        >
          <motion.form
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onSubmit={submit}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-950/95 p-8 shadow-2xl shadow-slate-950/40"
          >
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">
                  {task ? "Edit task" : "Create new task"}
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Capture the details and keep your focus on what matters.
                </p>
              </div>
              <span className="rounded-full bg-cyan-500/10 px-3 py-2 text-xs uppercase tracking-[0.24em] text-cyan-200">
                {task ? "Edit mode" : "Quick entry"}
              </span>
            </div>
            <div className="grid gap-4">
              <input
                autoFocus
                value={form.title}
                onChange={(event) => update("title", event.target.value)}
                placeholder="Task title"
                className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-4 text-base text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
              <textarea
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
                placeholder="Description"
                rows={4}
                className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-4 text-base text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
              <div className="grid gap-4 lg:grid-cols-3">
                <input
                  value={form.category}
                  onChange={(event) => update("category", event.target.value)}
                  placeholder="Category"
                  className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-4 text-base text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(event) => update("dueDate", event.target.value)}
                  className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-4 text-base text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
                <select
                  value={form.priority}
                  onChange={(event) => update("priority", event.target.value)}
                  className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-4 text-base text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                >
                  {PRIORITIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => update("dueDate", getDateOffsetISO(0))}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-cyan-500/15"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => update("dueDate", getDateOffsetISO(1))}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-cyan-500/15"
                >
                  Tomorrow
                </button>
                <button
                  type="button"
                  onClick={() => update("dueDate", getDateOffsetISO(7))}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-cyan-500/15"
                >
                  Next 7 Days
                </button>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-3 text-sm text-slate-300 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-3xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5"
              >
                {task ? "Save changes" : "Add task"}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TaskModal;
