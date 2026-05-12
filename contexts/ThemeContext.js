import { createContext, useContext, useState, useEffect } from 'react'

const DARK_CSS = `
  :root {
    --bg: #1C1917;
    --bg-sidebar: #231F1C;
    --card: #2C2723;
    --card-hover: #332E29;
    --border: #3D3530;
    --text: #EDE8E1;
    --text-mid: #A89890;
    --text-light: #6B5F58;
    --green: #8FAA8C;
    --green-dark: #6D8B6A;
    --green-light: #1E2D1C;
    --warm: #C47A5A;
    --warm-dark: #A85E42;
    --warm-light: #2C1E18;
    --blue: #8A9BAA;
    --blue-light: #1A2530;
    --shadow: rgba(0,0,0,0.28);
    --shadow-md: rgba(0,0,0,0.45);
    --shadow-lg: rgba(0,0,0,0.6);
    --glass: rgba(28, 25, 23, 0.85);
  }
`

const ThemeContext = createContext({ dark: false, toggle: () => {} })

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setDark(saved ? saved === 'dark' : prefersDark)
  }, [])

  useEffect(() => {
    let el = document.getElementById('__theme_dark__')
    if (!el) {
      el = document.createElement('style')
      el.id = '__theme_dark__'
      document.head.appendChild(el)
    }
    el.textContent = dark ? DARK_CSS : ''
    document.body.style.transition = 'background 0.35s ease, color 0.35s ease'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
