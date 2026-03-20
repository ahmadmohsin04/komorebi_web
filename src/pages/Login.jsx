import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const glassDark = {
  background: 'rgba(10,14,26,0.55)',
  backdropFilter: 'blur(32px) saturate(200%)',
  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
  border: '1px solid rgba(255,255,255,0.1)',
  boxShadow: '0 16px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
}

function OrbField() {
  const orbs = [
    { left: '10%',  top: '20%', w: 500, color: '#3b5bdb', opacity: 0.3 },
    { left: '70%',  top: '10%', w: 400, color: '#7c3aed', opacity: 0.25 },
    { left: '50%',  top: '65%', w: 450, color: '#0ea5e9', opacity: 0.2 },
  ]
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {orbs.map((o, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: o.left, top: o.top,
          width: o.w, height: o.w,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${o.color} 0%, transparent 70%)`,
          opacity: o.opacity,
          transform: 'translate(-50%, -50%)',
          filter: 'blur(40px)',
        }} />
      ))}
    </div>
  )
}

export default function Login() {
  const { loginWithGoogle } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async () => {
    try {
      await loginWithGoogle()
      navigate('/dashboard')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: '#0a0e1a', position: 'relative',
    }}>
      <OrbField />
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          ...glassDark, borderRadius: 28,
          padding: '56px 48px', width: 'min(420px, calc(100% - 48px))',
          textAlign: 'center', position: 'relative', zIndex: 1,
        }}
      >
        {/* Shimmer */}
        <div style={{
          position: 'absolute', top: 0, left: '15%', right: '15%', height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
        }} />

        {/* Logo */}
        <div style={{
          width: 56, height: 56, borderRadius: 16, margin: '0 auto 20px',
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(99,102,241,0.45)',
        }}>
          <GraduationCap size={26} color="#fff" />
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 36,
          fontWeight: 400, color: 'rgba(255,255,255,0.95)',
          marginBottom: 8, letterSpacing: '0.02em',
        }}>Komorebi</h1>

        <p style={{
          fontFamily: 'var(--font-body)', fontSize: 14,
          color: 'rgba(255,255,255,0.45)', marginBottom: 44,
          lineHeight: 1.6, fontWeight: 300,
        }}>
          Your academic life, beautifully organised.
        </p>

        {/* Google Sign In */}
        <motion.button
          whileHover={{ scale: 1.03, boxShadow: '0 8px 30px rgba(99,102,241,0.4)' }}
          whileTap={{ scale: 0.97 }}
          onClick={handleLogin}
          style={{
            width: '100%', padding: '14px 24px',
            borderRadius: 14, border: '1px solid rgba(255,255,255,0.15)',
            background: 'rgba(255,255,255,0.07)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
            fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500,
            color: 'rgba(255,255,255,0.9)', marginBottom: 16,
            backdropFilter: 'blur(12px)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.5 33.3 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 20-9 20-20 0-1.3-.1-2.7-.4-4z"/>
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16 19 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.5 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.3 26.8 36 24 36c-5.1 0-9.4-2.6-11.3-6.5l-6.5 5C9.8 39.8 16.4 44 24 44z"/>
            <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.9 2.5-2.6 4.6-4.9 6l6.2 5.2C40.3 35.7 44 30.3 44 24c0-1.3-.1-2.7-.4-4z"/>
          </svg>
          Continue with Google
        </motion.button>

        <p style={{
          fontSize: 12, color: 'rgba(255,255,255,0.25)',
          fontFamily: 'var(--font-body)', lineHeight: 1.6,
        }}>
          By continuing, you agree to Komorebi's terms of service.
        </p>
      </motion.div>
    </div>
  )
}