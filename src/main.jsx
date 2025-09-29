import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AutoFillForm from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AutoFillForm />
  </StrictMode>,
)
