import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { arrayMove } from '@dnd-kit/sortable'
import { uid } from '../utils/helpers'

export const useAppStore = create(
  persist(
    (set, get) => ({
      username: '',
      darkMode: true,
      activeView: 'dashboard',
      search: '',
      filterStatus: 'all',
      filterPriority: 'all',
      filterCategory: 'all',
      tasks: [],

      login: (username) => {
        localStorage.setItem('username', username)
        set({ username })
      },
      logout: () => {
        localStorage.removeItem('username')
        set({ username: '' })
      },
      setDarkMode: (darkMode) => set({ darkMode }),
      setActiveView: (activeView) => set({ activeView }),
      setSearch: (search) => set({ search }),
      setFilterStatus: (filterStatus) => set({ filterStatus }),
      setFilterPriority: (filterPriority) => set({ filterPriority }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),

      addTask: (payload) =>
        set((state) => ({
          tasks: [{ ...payload, id: uid(), completed: false, createdAt: new Date().toISOString() }, ...state.tasks],
        })),
      updateTask: (taskId, payload) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === taskId ? { ...task, ...payload } : task)),
        })),
      deleteTask: (taskId) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId),
        })),
      toggleComplete: (taskId) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, completed: !task.completed } : task,
          ),
        })),
      reorderTasks: (activeId, overId) => {
        if (!overId || activeId === overId) return
        const tasks = get().tasks
        const oldIndex = tasks.findIndex((task) => task.id === activeId)
        const newIndex = tasks.findIndex((task) => task.id === overId)
        if (oldIndex < 0 || newIndex < 0) return
        set({ tasks: arrayMove(tasks, oldIndex, newIndex) })
      },
    }),
    {
      name: 'task-saas-storage',
      version: 1,
      merge: (persistedState, currentState) => {
        const incoming = persistedState || {}
        const safeTasks = Array.isArray(incoming.tasks)
          ? incoming.tasks.filter((task) => task && typeof task === 'object')
          : []

        return {
          ...currentState,
          ...incoming,
          username: typeof incoming.username === 'string' ? incoming.username : '',
          tasks: safeTasks.map((task) => ({
            createdAt: task.createdAt || new Date().toISOString(),
            ...task,
          })),
          darkMode: typeof incoming.darkMode === 'boolean' ? incoming.darkMode : true,
        }
      },
    },
  ),
)
