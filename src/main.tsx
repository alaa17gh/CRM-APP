import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from 'react-router-dom'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { CRMProvider } from './context/CRMContext'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <CRMProvider>
        <App />
      </CRMProvider>
    </HashRouter>
  </StrictMode>,
)
