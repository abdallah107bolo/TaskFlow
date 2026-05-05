import { useEffect } from 'react'

export const useLocalStorageSync = (key, value) => {
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
}

export const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
