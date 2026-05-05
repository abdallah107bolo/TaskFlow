import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  AlertCircle,
  CalendarClock,
  Check,
  GripVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";
import {
  classByPriority,
  formatDate,
  getTaskSectionLabel,
  isOverdue,
  relativeTimeFrom,
} from "../utils/helpers";

const highlightText = (text, query) => {
  const raw = String(text || "");
  if (!query.trim()) return raw;
  const normalized = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = new RegExp(`(${normalized})`, "ig");
  const parts = raw.split(matcher);
  return parts.map((part, index) =>
    part.toLowerCase() === query.trim().toLowerCase() ? (
      <mark
        key={`${part}-${index}`}
        className="rounded bg-cyan-300/20 px-1 text-inherit"
      >
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
};

const TaskCard = ({ task, onToggle, onEdit, onDelete, searchTerm }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });
  const overdue = isOverdue(task);
  const sectionLabel = getTaskSectionLabel(task);

  return (
    <motion.article
      ref={setNodeRef}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{
        opacity: task.completed ? 0.78 : 1,
        y: 0,
        x: task.completed ? 6 : 0,
      }}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={clsx(
        "rounded-[1.75rem] border p-5 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl",
        task.completed
          ? "border-emerald-500/20 bg-emerald-500/10 text-slate-200"
          : "border-white/10 bg-slate-900/95 text-slate-100",
      )}
    >
      <div className="flex gap-4">
        <button
          {...attributes}
          {...listeners}
          className="rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-300"
          aria-label="Drag task"
        >
          <GripVertical size={18} />
        </button>
        <div className="flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span
              className={clsx(
                "rounded-full px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]",
                task.completed
                  ? "bg-emerald-500/15 text-emerald-200"
                  : "bg-white/5 text-slate-300",
              )}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>
            <span
              className={clsx(
                "rounded-full border px-2.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em]",
                classByPriority[task.priority],
              )}
            >
              {task.priority}
            </span>
            {!!task.category && (
              <span className="rounded-full border border-cyan-400/15 bg-cyan-500/10 px-2.5 py-1.5 text-xs text-cyan-200">
                {task.category}
              </span>
            )}
            <span className="rounded-full border border-indigo-400/15 bg-indigo-500/10 px-2.5 py-1.5 text-xs text-indigo-200">
              {sectionLabel}
            </span>
            {overdue && (
              <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/20 bg-rose-500/10 px-2.5 py-1.5 text-xs text-rose-200">
                <AlertCircle size={12} />
                Overdue
              </span>
            )}
          </div>
          <h3
            className={clsx(
              "text-lg font-semibold leading-6",
              task.completed ? "text-slate-300 line-through" : "text-white",
            )}
          >
            {highlightText(task.title, searchTerm)}
          </h3>
          {!!task.description && (
            <p className="mt-2 text-sm leading-6 text-slate-400">
              {highlightText(task.description, searchTerm)}
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-2xl bg-slate-950/70 px-3 py-2">
                <CalendarClock size={14} />
                {formatDate(task.dueDate)}
              </span>
              <span className="text-xs text-slate-400">
                {relativeTimeFrom(task.createdAt)}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => onToggle(task.id)}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-200 transition hover:bg-emerald-500/20"
              >
                <Check size={16} />
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button
                onClick={() => onEdit(task)}
                className="rounded-2xl bg-white/5 p-2 text-slate-300 transition hover:bg-cyan-500/15 hover:text-cyan-200"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="rounded-2xl bg-white/5 p-2 text-slate-300 transition hover:bg-rose-500/15 hover:text-rose-200"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default TaskCard;
