import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PostProvider } from './context/PostContext' // 👈 เพิ่ม

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PostProvider>   {/* 👈 ครอบตรงนี้ */}
      <App />
    </PostProvider>
  </StrictMode>,
)