import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Time from './Ex1.jsx'
import EX2 from './EX2.jsx'
import App2 from './APP2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Time/>
    <EX2/>
    <App2 />

  </StrictMode>,
)
