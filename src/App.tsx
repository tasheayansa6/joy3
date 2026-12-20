import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { About } from './pages/About'
import { Express } from './pages/Express'
import { Home } from './pages/Home'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/express" element={<Express />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
