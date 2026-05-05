import { Component } from 'react'

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="grid min-h-screen place-items-center bg-slate-950 px-6 text-center text-white">
          <div className="max-w-md space-y-3 rounded-2xl border border-white/15 bg-white/5 p-6">
            <h1 className="text-2xl font-semibold">Something went wrong</h1>
            <p className="text-slate-300">
              We fixed the app to be more resilient. Please hard refresh the page once.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-xl bg-indigo-500 px-4 py-2 font-medium text-white"
            >
              Reload
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default AppErrorBoundary
