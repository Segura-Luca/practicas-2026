import { useState, useEffect } from 'react'
import { Counter } from './Counter'

function App() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true)
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  return (
    <div className="app-container">
      <button className="theme-toggle" onClick={toggleTheme}>
        {isDark ? '☀️ Claro' : '🌙 Oscuro'}
      </button>
      
      <Counter />
    </div>
  )
}

export default App
