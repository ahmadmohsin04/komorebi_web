import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, CalendarCheck, BookOpen, CheckSquare,
  Focus, BookMarked, Bell, CreditCard, LogOut, GraduationCap
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/dashboard',     icon: LayoutDashboard, label: 'Dashboard'     },
  { to: '/attendance',    icon: CalendarCheck,   label: 'Attendance'    },
  { to: '/notes',         icon: BookOpen,        label: 'Notes'         },
  { to: '/tasks',         icon: CheckSquare,     label: 'Tasks'         },
  { to: '/focus',         icon: Focus,           label: 'Focus'         },
  { to: '/study-planner', icon: BookMarked,      label: 'Study Planner' },
  { to: '/class-alarm',   icon: Bell,            label: 'Class Alarm'   },
  { to: '/student-card',  icon: CreditCard,      label: 'Student Card'  },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <motion.aside
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', left: 0, top: 0, bottom: 0,
        width: 240, zIndex: 50,
        background: 'rgba(10,14,26,0.7)',
        backdropFilter: 'blur(32px) saturate(180%)',
        WebkitBackdropFilter: 'blur(32px) saturate(180%)',
        borderRight: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', flexDirection: 'column',
        padding: '24px 0',
      }}
    >
      {/* Logo */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 20px 28px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10, flexShrink: 0,
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <GraduationCap size={16} color="#fff" />
        </div>
        <span style={{
          fontFamily: 'var(--font-display)', fontSize: 20,
          fontWeight: 600, color: 'rgba(255,255,255,0.9)',
          letterSpacing: '0.02em',
        }}>Komorebi</span>
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} style={{ textDecoration: 'none' }}>
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 3 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 14px', borderRadius: 12, cursor: 'pointer',
                  background: isActive ? 'rgba(99,102,241,0.18)' : 'transparent',
                  border: isActive ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
                  transition: 'background 0.2s, border 0.2s',
                }}
              >
                <Icon size={17} color={isActive ? '#a5b4fc' : 'rgba(255,255,255,0.4)'} />
                <span style={{
                  fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: isActive ? 500 : 400,
                  color: isActive ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.45)',
                  letterSpacing: '0.01em',
                }}>{label}</span>
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div style={{
        padding: '16px 12px 0',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        {/* Avatar + name */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 14px', marginBottom: 4,
        }}>
          <img
            src={user?.photoURL || 'https://ui-avatars.com/api/?name=' + user?.displayName}
            alt="avatar"
            style={{ width: 30, height: 30, borderRadius: '50%', flexShrink: 0 }}
          />
          <div style={{ minWidth: 0 }}>
            <div style={{
              fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.85)',
              fontFamily: 'var(--font-body)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {user?.displayName?.split(' ')[0]}
            </div>
            <div style={{
              fontSize: 11, color: 'rgba(255,255,255,0.3)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {user?.email}
            </div>
          </div>
        </div>

        {/* Logout */}
        <motion.button
          whileHover={{ x: 3 }}
          onClick={handleLogout}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 14px', borderRadius: 12, cursor: 'pointer',
            background: 'transparent', border: 'none',
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <LogOut size={17} color="rgba(239,68,68,0.6)" />
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: 14,
            color: 'rgba(239,68,68,0.6)', fontWeight: 400,
          }}>Sign Out</span>
        </motion.button>
      </div>
    </motion.aside>
  )
}