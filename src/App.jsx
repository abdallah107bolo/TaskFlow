import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import { useAppStore } from './store/useAppStore'
import AppErrorBoundary from './components/AppErrorBoundary'

const App = () => {
  const username = useAppStore((state) => state.username)
  const login = useAppStore((state) => state.login)
  const darkMode = useAppStore((state) => state.darkMode)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <AppErrorBoundary>
      {username ? <DashboardPage /> : <LoginPage onLogin={login} />}
      <Toaster position="top-right" toastOptions={{ style: { borderRadius: '14px' } }} />
    </AppErrorBoundary>
  )
}

export default App
