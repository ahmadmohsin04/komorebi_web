import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { BookOpen, CheckSquare, CalendarCheck, Focus, Sparkles } from 'lucide-react'

const glass = {
  background: 'rgba(255,255,255,0.06)',
  backdropFilter: 'blur(24px) saturate(180%)',
  WebkitBackdropFilter: 'blur(24px) saturate(180%)',
  border: '1px solid rgba(255,255,255,0.1)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
}

const quickLinks = [
  { label: 'Attendance',    icon: CalendarCheck, color: '#6366f1', to: '/attendance' },
  { label: 'Notes',         icon: BookOpen,      color: '#a855f7', to: '/notes'      },
  { label: 'Tasks',         icon: CheckSquare,   color: '#0ea5e9', to: '/tasks'      },
  { label: 'Focus Mode',    icon: Focus,         color: '#10b981', to: '/focus'      },
]

export default function Dashboard() {
  const { user } = useAuth()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = user?.displayName?.split(' ')[0] || 'Student'

  return (
    <div style={{
      minHeight: '100vh', background: '#0a0e1a',
      padding: '48px 40px',
    }}>
      {/* Orbs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {[
          { left: '60%', top: '10%', w: 400, color: '#3b5bdb', op: 0.2 },
          { left: '80%', top: '60%', w: 300, color: '#7c3aed', op: 0.15 },
        ].map((o, i) => (
          <div key={i} style={{
            position: 'absolute', left: o.left, top: o.top,
            width: o.w, height: o.w, borderRadius: '50%',
            background: `radial-gradient(circle, ${o.color} 0%, transparent 70%)`,
            opacity: o.op, transform: 'translate(-50%,-50%)', filter: 'blur(60px)',
          }} />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 900 }}>
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 48 }}
        >
          <div style={{
            fontSize: 13, color: 'rgba(255,255,255,0.35)',
            letterSpacing: '0.08em', marginBottom: 8,
            fontFamily: 'var(--font-body)',
          }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 300, color: 'rgba(255,255,255,0.95)',
            lineHeight: 1.1,
          }}>
            {greeting},<br />
            <em style={{ fontStyle: 'italic' }}>{firstName}.</em>
          </h1>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{ marginBottom: 36 }}
        >
          <div style={{
            fontSize: 11, letterSpacing: '0.12em',
            color: 'rgba(255,255,255,0.3)', marginBottom: 16,
            fontFamily: 'var(--font-body)', fontWeight: 500,
          }}>QUICK ACCESS</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            {quickLinks.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.a
                  key={i} href={item.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  whileHover={{ y: -4, boxShadow: `0 16px 40px rgba(0,0,0,0.3)` }}
                  style={{
                    ...glass, borderRadius: 18, padding: '22px 20px',
                    cursor: 'pointer', textDecoration: 'none',
                    display: 'flex', flexDirection: 'column', gap: 12,
                    position: 'relative', overflow: 'hidden',
                  }}
                >
                  <div style={{
                    position: 'absolute', top: 0, left: '10%', right: '10%', height: 1,
                    background: `linear-gradient(90deg, transparent, ${item.color}55, transparent)`,
                  }} />
                  <div style={{
                    width: 40, height: 40, borderRadius: 12,
                    background: `${item.color}1a`,
                    border: `1px solid ${item.color}33`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={18} color={item.color} />
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500,
                    color: 'rgba(255,255,255,0.8)',
                  }}>{item.label}</span>
                </motion.a>
              )
            })}
          </div>
        </motion.div>

        {/* Welcome card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          style={{
            ...glass, borderRadius: 20, padding: '28px 32px',
            display: 'flex', alignItems: 'center', gap: 20,
          }}
        >
          <Sparkles size={28} color="#a5b4fc" style={{ flexShrink: 0 }} />
          <div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400,
              color: 'rgba(255,255,255,0.9)', marginBottom: 6,
            }}>
              Welcome to Komorebi
            </div>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: 13,
              color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, fontWeight: 300,
            }}>
              Start by setting up your timetable in Attendance, then add your first task. Your academic command centre is ready.
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}