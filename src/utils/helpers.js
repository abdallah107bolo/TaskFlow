export const uid = () => crypto.randomUUID()

export const formatDate = (value) => {
  if (!value) return 'No due date'
  return new Date(value).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const calcProgress = (tasks) => {
  if (!tasks.length) return 0
  const completed = tasks.filter((task) => task.completed).length
  return Math.round((completed / tasks.length) * 100)
}

export const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')

export const relativeTimeFrom = (value) => {
  if (!value) return 'Created just now'
  const then = new Date(value).getTime()
  if (Number.isNaN(then)) return 'Created recently'
  const diffMins = Math.max(0, Math.floor((Date.now() - then) / 60000))
  if (diffMins < 1) return 'Created just now'
  if (diffMins < 60) return `Created ${diffMins}m ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `Created ${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  return `Created ${diffDays}d ago`
}

export const isOverdue = (task) => {
  if (!task?.dueDate || task?.completed) return false
  const due = new Date(task.dueDate)
  if (Number.isNaN(due.getTime())) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return due < today
}

export const parseSmartDate = (rawTitle = '') => {
  const title = String(rawTitle)
  const lowered = title.toLowerCase()
  const base = new Date()
  base.setHours(0, 0, 0, 0)

  let offsetDays = null
  if (/\b(day after tomorrow|next tomorrow)\b/.test(lowered)) offsetDays = 2
  else if (/\btomorrow\b/.test(lowered)) offsetDays = 1

  if (offsetDays === null) return { dueDate: '', cleanedTitle: title.trim() }

  const due = new Date(base)
  due.setDate(base.getDate() + offsetDays)
  const dueDate = due.toISOString().slice(0, 10)
  const cleanedTitle = title
    .replace(/\b(day after tomorrow|next tomorrow|tomorrow)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim()

  return { dueDate, cleanedTitle: cleanedTitle || title.trim() }
}

export const getDateOffsetISO = (days = 0) => {
  const base = new Date()
  base.setHours(0, 0, 0, 0)
  base.setDate(base.getDate() + days)
  return base.toISOString().slice(0, 10)
}

export const getTaskSectionLabel = (task) => {
  if (!task?.dueDate) return 'No date'
  const due = new Date(task.dueDate)
  if (Number.isNaN(due.getTime())) return 'No date'

  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const d = new Date(due)
  d.setHours(0, 0, 0, 0)
  const diff = Math.round((d - now) / 86400000)
  if (diff < 0) return 'Overdue'
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === 2) return 'Next tomorrow'
  return 'Upcoming'
}

export const classByPriority = {
  Low: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  Medium: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  High: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
}
