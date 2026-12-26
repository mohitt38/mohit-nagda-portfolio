import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { motionAllowed } from './hooks/useMotion.ts'
import { ThemeProvider } from './theme/ThemeProvider.tsx'

// Scroll motion in index.css only applies under this class.
document.documentElement.classList.toggle('motion', motionAllowed())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
