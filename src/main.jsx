import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ShopProvider } from './context/ShopContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ShopProvider>
        <App />
      </ShopProvider>
    </ThemeProvider>
  </StrictMode>,
)
