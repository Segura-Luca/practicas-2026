import { useState, useEffect } from 'react'
import { BusinessCard } from './BusinessCard'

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

  const userData = {
    firstName: "Lionel",
    lastName: "Messi",
    profession: "Campeón del Mundo",
    imageUrl: "/avatar.jpg",
    email: "leomessi@intermiamicf.com",
    website: "https://messi.com"
  }

  return (
    <div className="app-container">
      <button className="theme-toggle" onClick={toggleTheme}>
        {isDark ? '☀️ Claro' : '🌙 Oscuro'}
      </button>
      
      <BusinessCard {...userData} />
    </div>
  )
}

export default App
