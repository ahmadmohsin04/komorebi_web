import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import LandingPage from './components/LandingPage'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Attendance from './pages/Attendance'
import Notes from './pages/Notes'
import Tasks from './pages/Tasks'
import Focus from './pages/Focus'
import StudyPlanner from './pages/StudyPlanner'
import ClassAlarm from './pages/ClassAlarm'
import StudentCard from './pages/StudentCard'
import Sidebar from './components/Sidebar'
import { useAuth } from './context/AuthContext'

function AppShell() {
  const { user } = useAuth()
  if (!user) return null
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, marginLeft: 240, minHeight: '100vh', position: 'relative' }}>
        <Routes>
          <Route path="/dashboard"    element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/attendance"   element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
          <Route path="/notes"        element={<ProtectedRoute><Notes /></ProtectedRoute>} />
          <Route path="/tasks"        element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
          <Route path="/focus"        element={<ProtectedRoute><Focus /></ProtectedRoute>} />
          <Route path="/study-planner" element={<ProtectedRoute><StudyPlanner /></ProtectedRoute>} />
          <Route path="/class-alarm"  element={<ProtectedRoute><ClassAlarm /></ProtectedRoute>} />
          <Route path="/student-card" element={<ProtectedRoute><StudentCard /></ProtectedRoute>} />
          <Route path="*"             element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </div>
  )
}

function RootRouter() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/"       element={<LandingPage />} />
      <Route path="/login"  element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/*"      element={<AppShell />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <RootRouter />
      </BrowserRouter>
    </AuthProvider>
  )
}