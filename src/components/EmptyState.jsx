import { Inbox } from "lucide-react";
import { motion } from "framer-motion";

const EmptyState = ({ title, message }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    className="grid place-items-center rounded-[1.75rem] border border-dashed border-white/10 bg-slate-900/90 py-16 px-6 text-center text-slate-300 shadow-lg shadow-slate-950/20"
  >
    <div className="space-y-4">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-200">
        <Inbox size={24} />
      </span>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="max-w-xs text-sm text-slate-400">{message}</p>
    </div>
  </motion.div>
);

export default EmptyState;
