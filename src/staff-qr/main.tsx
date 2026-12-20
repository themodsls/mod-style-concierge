import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import './staff-qr.css'
import { StaffQrApp } from './StaffQrApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StaffQrApp />
  </StrictMode>,
)
