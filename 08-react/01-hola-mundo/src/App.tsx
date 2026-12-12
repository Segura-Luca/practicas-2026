import { useState, useEffect } from 'react'

function App() {
  const [isDark, setIsDark] = useState(false)
  const [textColor, setTextColor] = useState('default')
  const [textSize, setTextSize] = useState('normal')
  const [fontFamily, setFontFamily] = useState('default')

  useEffect(() => {
    // Check system preference on load
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true)
    }
  }, [])

  useEffect(() => {
    // Apply theme
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  // Combine dynamic classes for the text
  const textClasses = `hello-text color-${textColor} size-${textSize} font-${fontFamily}`

  return (
    <div className="app-container">


      <div className="hello-card">
        <div className="text-wrapper">
          <h1 className={textClasses}>¡Hola, mundo!</h1>
        </div>
        
        <div className="controls-container">
          <div className="control-group">
            <h3>Color</h3>
            <div className="buttons-row">
              <button className={textColor === 'default' ? 'active' : ''} onClick={() => setTextColor('default')}>Degradado</button>
              <button className={textColor === 'rojo' ? 'active' : ''} onClick={() => setTextColor('rojo')}>Rojo</button>
              <button className={textColor === 'verde' ? 'active' : ''} onClick={() => setTextColor('verde')}>Verde</button>
              <button className={textColor === 'azul' ? 'active' : ''} onClick={() => setTextColor('azul')}>Azul</button>
            </div>
          </div>
          
          <div className="control-group">
            <h3>Tamaño</h3>
            <div className="buttons-row">
              <button className={textSize === 'small' ? 'active' : ''} onClick={() => setTextSize('small')}>Pequeño</button>
              <button className={textSize === 'normal' ? 'active' : ''} onClick={() => setTextSize('normal')}>Normal</button>
              <button className={textSize === 'large' ? 'active' : ''} onClick={() => setTextSize('large')}>Grande</button>
            </div>
          </div>

          <div className="control-group">
            <h3>Fuente</h3>
            <div className="buttons-row">
              <button className={fontFamily === 'default' ? 'active' : ''} onClick={() => setFontFamily('default')}>Sans</button>
              <button className={fontFamily === 'serif' ? 'active' : ''} onClick={() => setFontFamily('serif')}>Serif</button>
              <button className={fontFamily === 'mono' ? 'active' : ''} onClick={() => setFontFamily('mono')}>Mono</button>
            </div>
          </div>
        </div>
      </div>
      <button className="theme-toggle" onClick={toggleTheme}>
        {isDark ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
      </button>
    </div>
  )
}

export default App
