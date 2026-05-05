import { useMemo, useState } from "react";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  calcProgress,
  getDateOffsetISO,
  parseSmartDate,
} from "../utils/helpers";
import { NAV_ITEMS } from "../utils/constants";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import FilterBar from "../components/FilterBar";
import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";
import TaskModal from "../components/TaskModal";
import FloatingAddButton from "../components/FloatingAddButton";
import StatsCards from "../components/StatsCards";
import ProgressChart from "../components/ProgressChart";
import { useAppStore } from "../store/useAppStore";

const DashboardPage = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [quickTask, setQuickTask] = useState("");
  const [quickDueDate, setQuickDueDate] = useState("");
  const username = useAppStore((state) => state.username);
  const darkMode = useAppStore((state) => state.darkMode);
  const activeView = useAppStore((state) => state.activeView);
  const search = useAppStore((state) => state.search);
  const filterStatus = useAppStore((state) => state.filterStatus);
  const filterPriority = useAppStore((state) => state.filterPriority);
  const filterCategory = useAppStore((state) => state.filterCategory);
  const tasks = useAppStore((state) => state.tasks);
  const setDarkMode = useAppStore((state) => state.setDarkMode);
  const setActiveView = useAppStore((state) => state.setActiveView);
  const setSearch = useAppStore((state) => state.setSearch);
  const setFilterStatus = useAppStore((state) => state.setFilterStatus);
  const setFilterPriority = useAppStore((state) => state.setFilterPriority);
  const setFilterCategory = useAppStore((state) => state.setFilterCategory);
  const addTask = useAppStore((state) => state.addTask);
  const updateTask = useAppStore((state) => state.updateTask);
  const deleteTask = useAppStore((state) => state.deleteTask);
  const toggleComplete = useAppStore((state) => state.toggleComplete);
  const reorderTasks = useAppStore((state) => state.reorderTasks);
  const logout = useAppStore((state) => state.logout);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const categories = useMemo(
    () => [...new Set(tasks.map((task) => task.category).filter(Boolean))],
    [tasks],
  );

  const baseFilteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const bySearch = `${task.title} ${task.description} ${task.category}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const byPriority =
        filterPriority === "all" || task.priority === filterPriority;
      const byCategory =
        filterCategory === "all" || task.category === filterCategory;
      return bySearch && byPriority && byCategory;
    });
  }, [tasks, search, filterPriority, filterCategory]);

  const visibleTasks = useMemo(() => {
    const statusFiltered =
      activeView === "completed"
        ? baseFilteredTasks.filter((task) => task.completed)
        : baseFilteredTasks.filter((task) => {
            if (filterStatus === "all") return true;
            if (filterStatus === "completed") return task.completed;
            return !task.completed;
          });

    if (activeView === "dashboard") return statusFiltered.slice(0, 6);
    return statusFiltered;
  }, [activeView, baseFilteredTasks, filterStatus]);

  const groupedByCategory = useMemo(() => {
    return visibleTasks.reduce((acc, task) => {
      const key = task.category?.trim() || "Uncategorized";
      acc[key] = acc[key] || [];
      acc[key].push(task);
      return acc;
    }, {});
  }, [visibleTasks]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;
  const progress = calcProgress(tasks);
  const addedToday = tasks.filter((task) => {
    const created = new Date(task.createdAt);
    if (Number.isNaN(created.getTime())) return false;
    const now = new Date();
    return created.toDateString() === now.toDateString();
  }).length;

  const saveTask = (payload) => {
    const smart = !payload.dueDate
      ? parseSmartDate(payload.title)
      : { dueDate: payload.dueDate, cleanedTitle: payload.title };
    const normalizedPayload = {
      ...payload,
      title: smart.cleanedTitle,
      dueDate: payload.dueDate || smart.dueDate,
    };

    if (editingTask) {
      updateTask(editingTask.id, normalizedPayload);
      toast.success("Task updated");
      setEditingTask(null);
      return;
    }
    addTask(normalizedPayload);
    toast.success("Task added");
  };

  const quickAddTask = (event) => {
    event.preventDefault();
    const rawTitle = quickTask.trim();
    if (!rawTitle) return;
    const smart = parseSmartDate(rawTitle);
    addTask({
      title: smart.cleanedTitle,
      description: "",
      category: "General",
      dueDate: quickDueDate || smart.dueDate,
      priority: "Medium",
    });
    setQuickTask("");
    setQuickDueDate("");
    toast.success("Task added");
  };

  const quickDateOptions = [
    { label: "Today", value: getDateOffsetISO(0) },
    { label: "Tomorrow", value: getDateOffsetISO(1) },
    { label: "Next 7 Days", value: getDateOffsetISO(7) },
  ];

  const renderTaskList = (list, title, message) => {
    if (!list.length) return <EmptyState title={title} message={message} />;
    return (
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={({ active, over }) => reorderTasks(active.id, over?.id)}
      >
        <SortableContext
          items={list.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {list.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                searchTerm={search}
                onToggle={(id) => {
                  toggleComplete(id);
                  toast.success("Task updated");
                }}
                onEdit={(selected) => {
                  setEditingTask(selected);
                  setModalOpen(true);
                }}
                onDelete={(id) => {
                  deleteTask(id);
                  toast.success("Task deleted");
                }}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    );
  };

  return (
    <div className="relative min-h-screen bg-slate-950 px-4 py-6 text-slate-100 transition-colors duration-300 md:px-6 lg:px-8">
      <div className="pointer-events-none absolute left-0 top-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[280px_1fr]">
        <Sidebar
          navItems={NAV_ITEMS}
          activeView={activeView}
          setActiveView={setActiveView}
        />
        <main className="space-y-5">
          <TopBar
            username={username}
            search={search}
            onSearch={setSearch}
            darkMode={darkMode}
            onDarkMode={setDarkMode}
            searching={search.trim().length > 0}
            onLogout={() => {
              localStorage.removeItem("username");
              logout();
              toast.success("Logged out");
            }}
          />

          <form
            onSubmit={quickAddTask}
            className="mb-4 rounded-[2rem] border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">
                  Quick add
                </p>
                <h2 className="text-xl font-semibold text-white">
                  Create a task in seconds
                </h2>
                <p className="max-w-2xl text-sm text-slate-400">
                  Type a task title, select a due date, or use natural language
                  like “Design review tomorrow”.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-400/30"
              >
                Add task fast
              </button>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-[1.8fr_0.8fr]">
              <input
                value={quickTask}
                onChange={(event) => setQuickTask(event.target.value)}
                placeholder="Add a new task..."
                className="w-full rounded-3xl border border-slate-800 bg-slate-950/95 px-5 py-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
              <div className="grid gap-2 rounded-3xl border border-slate-800 bg-slate-950/95 p-3">
                <label className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Due date
                </label>
                <input
                  type="date"
                  value={quickDueDate}
                  onChange={(event) => setQuickDueDate(event.target.value)}
                  className="rounded-2xl border border-slate-800 bg-slate-950/90 px-3 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {quickDateOptions.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setQuickDueDate(option.value)}
                  className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                    quickDueDate === option.value
                      ? "bg-cyan-500/20 text-cyan-200"
                      : "bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {option.label}
                </button>
              ))}
              {!!quickDueDate && (
                <button
                  type="button"
                  onClick={() => setQuickDueDate("")}
                  className="rounded-full bg-white/5 px-3 py-2 text-xs text-slate-300 transition hover:bg-white/10"
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          <AnimatePresence mode="wait">
            <motion.section
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeView === "dashboard" && (
                <div className="space-y-6">
                  <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
                    <StatsCards
                      total={tasks.length}
                      completed={completedCount}
                      pending={pendingCount}
                      addedToday={addedToday}
                    />
                    <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                            Progress
                          </p>
                          <h3 className="text-xl font-semibold text-white">
                            Your weekly momentum
                          </h3>
                        </div>
                        <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-sm text-cyan-200">
                          {progress}%
                        </span>
                      </div>
                      <ProgressChart
                        completed={completedCount}
                        pending={pendingCount}
                      />
                    </div>
                  </div>

                  <section className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">
                          Recent tasks
                        </p>
                        <h2 className="text-2xl font-semibold text-white">
                          What to focus on next
                        </h2>
                      </div>
                      <p className="text-sm text-slate-400">
                        Drag to reorder and keep your flow intact.
                      </p>
                    </div>
                    {renderTaskList(
                      visibleTasks,
                      "You're all clear 🎉 Add a task to get started.",
                      "Your latest tasks will show up here.",
                    )}
                  </section>
                </div>
              )}

              {activeView === "all" && (
                <div className="space-y-5">
                  <section className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
                    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">
                          All tasks
                        </p>
                        <h2 className="text-2xl font-semibold text-white">
                          Your full task list
                        </h2>
                      </div>
                      <p className="text-sm text-slate-400">
                        Filtered by search and status.
                      </p>
                    </div>
                    <FilterBar
                      categories={categories}
                      filterStatus={filterStatus}
                      setFilterStatus={setFilterStatus}
                      filterPriority={filterPriority}
                      setFilterPriority={setFilterPriority}
                      filterCategory={filterCategory}
                      setFilterCategory={setFilterCategory}
                    />
                    {renderTaskList(
                      visibleTasks,
                      "You're all clear 🎉 Add a task to get started.",
                      "No tasks match your current filters.",
                    )}
                  </section>
                </div>
              )}

              {activeView === "completed" && (
                <div className="space-y-5">
                  <section className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
                    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">
                          Completed
                        </p>
                        <h2 className="text-2xl font-semibold text-white">
                          Finished tasks
                        </h2>
                      </div>
                      <p className="text-sm text-slate-400">
                        Celebrate your progress.
                      </p>
                    </div>
                    <FilterBar
                      categories={categories}
                      filterStatus="completed"
                      setFilterStatus={setFilterStatus}
                      filterPriority={filterPriority}
                      setFilterPriority={setFilterPriority}
                      filterCategory={filterCategory}
                      setFilterCategory={setFilterCategory}
                      disableStatus
                    />
                    {renderTaskList(
                      visibleTasks,
                      "No completed tasks yet",
                      "Complete a task and it will show here.",
                    )}
                  </section>
                </div>
              )}

              {activeView === "categories" && (
                <div className="space-y-5">
                  <section className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
                    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">
                          Categories
                        </p>
                        <h2 className="text-2xl font-semibold text-white">
                          Organized by context
                        </h2>
                      </div>
                      <p className="text-sm text-slate-400">
                        Group tasks by category for a calm overview.
                      </p>
                    </div>
                    <FilterBar
                      categories={categories}
                      filterStatus={filterStatus}
                      setFilterStatus={setFilterStatus}
                      filterPriority={filterPriority}
                      setFilterPriority={setFilterPriority}
                      filterCategory={filterCategory}
                      setFilterCategory={setFilterCategory}
                    />
                    {!Object.keys(groupedByCategory).length ? (
                      <EmptyState
                        title="No category tasks yet"
                        message="Add category names in tasks to see grouped sections."
                      />
                    ) : (
                      <div className="space-y-4">
                        {Object.entries(groupedByCategory).map(
                          ([category, list]) => (
                            <section
                              key={category}
                              className="rounded-3xl border border-white/10 bg-slate-950/90 p-5"
                            >
                              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                                {category}
                              </h3>
                              <div className="space-y-3">
                                {list.map((task) => (
                                  <TaskCard
                                    key={task.id}
                                    task={task}
                                    searchTerm={search}
                                    onToggle={(id) => {
                                      toggleComplete(id);
                                      toast.success("Task updated");
                                    }}
                                    onEdit={(selected) => {
                                      setEditingTask(selected);
                                      setModalOpen(true);
                                    }}
                                    onDelete={(id) => {
                                      deleteTask(id);
                                      toast.success("Task deleted");
                                    }}
                                  />
                                ))}
                              </div>
                            </section>
                          ),
                        )}
                      </div>
                    )}
                  </section>
                </div>
              )}
            </motion.section>
          </AnimatePresence>
        </main>
      </div>
      <FloatingAddButton
        onClick={() => {
          setEditingTask(null);
          setModalOpen(true);
        }}
      />
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={saveTask}
        task={editingTask}
      />
    </div>
  );
};

export default DashboardPage;
