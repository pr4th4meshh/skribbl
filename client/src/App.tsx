import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { TanstackProvider } from '@/providers/tanstack'
import { Home } from '@/pages/Home'
import { Login } from '@/pages/Login'
import { Register } from '@/pages/Register'
import { Room } from '@/pages/Room'
import { Leaderboard } from '@/pages/Leaderboard'
import { BackendWakeupModal } from '@/components/common/BackendWakeupModal'

export default function App() {
  return (
    <TanstackProvider>
      <BackendWakeupModal />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/room/:code" element={<Room />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </TanstackProvider>
  )
}
