import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen, Calendar, BarChart2, Users, Bell,
  ArrowRight, Sparkles, GraduationCap, Star
} from 'lucide-react'

/* ─── Glass Style Tokens ───────────────────────────────────── */
const glass = {
  background: 'rgba(255,255,255,0.08)',
  backdropFilter: 'blur(24px) saturate(180%)',
  WebkitBackdropFilter: 'blur(24px) saturate(180%)',
  border: '1px solid rgba(255,255,255,0.18)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.15)',
}

const glassDark = {
  background: 'rgba(10,14,26,0.5)',
  backdropFilter: 'blur(32px) saturate(200%)',
  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
  border: '1px solid rgba(255,255,255,0.1)',
  boxShadow: '0 16px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
}

/* ─── Orb Background ───────────────────────────────────────── */
function OrbField() {
  const orbs = [
    { cx: '15%', cy: '20%', r: 340, color: '#3b5bdb', opacity: 0.35, duration: 18 },
    { cx: '80%', cy: '15%', r: 280, color: '#7c3aed', opacity: 0.28, duration: 22 },
    { cx: '60%', cy: '70%', r: 380, color: '#0ea5e9', opacity: 0.22, duration: 26 },
    { cx: '10%', cy: '75%', r: 220, color: '#6366f1', opacity: 0.20, duration: 20 },
    { cx: '90%', cy: '55%', r: 200, color: '#a855f7', opacity: 0.18, duration: 24 },
  ]
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          {orbs.map((o, i) => (
            <radialGradient key={i} id={`orb${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={o.color} stopOpacity={o.opacity} />
              <stop offset="100%" stopColor={o.color} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>
        {orbs.map((o, i) => (
          <motion.ellipse
            key={i}
            cx={o.cx} cy={o.cy}
            rx={o.r} ry={o.r * 0.85}
            fill={`url(#orb${i})`}
            animate={{
              cx: [o.cx, `${parseFloat(o.cx) + (i % 2 === 0 ? 8 : -6)}%`, o.cx],
              cy: [o.cy, `${parseFloat(o.cy) + (i % 3 === 0 ? 6 : -8)}%`, o.cy],
              rx: [o.r, o.r * 1.1, o.r],
            }}
            transition={{ duration: o.duration, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </svg>
      {/* Grain overlay */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.35, zIndex: 2,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
      }} />
    </div>
  )
}

/* ─── Navbar ───────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.div
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 20,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <nav style={{
        pointerEvents: 'all',
        width: 'min(900px, calc(100% - 48px))',
        borderRadius: 20,
        padding: '13px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.4s, border-color 0.4s, box-shadow 0.4s',
        ...(scrolled ? glassDark : {
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: 'none',
        }),
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10, flexShrink: 0,
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(99,102,241,0.45)',
          }}>
            <GraduationCap size={17} color="#fff" />
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: '0.03em',
            color: 'rgba(255,255,255,0.95)',
            whiteSpace: 'nowrap',
          }}>
            Komorebi
          </span>
        </div>

        {/* Nav links + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          {['Features', 'About', 'Beta'].map(item => (
            <a key={item} href="#" style={{
              fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 400,
              color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
              letterSpacing: '0.04em', transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.95)'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
            >{item}</a>
          ))}
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            style={{
              padding: '9px 20px', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, #6366f1, #a855f7)',
              color: '#fff', fontSize: 13, fontWeight: 500,
              fontFamily: 'var(--font-body)', letterSpacing: '0.02em',
              boxShadow: '0 4px 16px rgba(99,102,241,0.35)',
              whiteSpace: 'nowrap',
            }}
          >
            Get Early Access
          </motion.button>
        </div>
      </nav>
    </motion.div>
  )
}

/* ─── Stat Card ────────────────────────────────────────────── */
function StatCard({ label, value, delta, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      style={{
        ...glass,
        borderRadius: 16,
        padding: '16px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        minWidth: 0,
        flex: 1,
      }}
    >
      <div style={{
        fontSize: 10, letterSpacing: '0.08em',
        color: 'rgba(255,255,255,0.4)', fontWeight: 500,
        whiteSpace: 'nowrap', overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>
        {label.toUpperCase()}
      </div>
<div style={{
  fontSize: 28,
  fontFamily: 'var(--font-body)',
  fontWeight: 500,
  color: '#fff',
  lineHeight: 1.1,
  letterSpacing: '-0.01em',
}}>
  {value}
</div>
      <div style={{ fontSize: 12, color, marginTop: 2, whiteSpace: 'nowrap' }}>
        {delta}
      </div>
    </motion.div>
  )
}

/* ─── Hero ─────────────────────────────────────────────────── */
function Hero() {
  const tasks = [
    { task: 'Submit Data Structures Assignment', course: 'CS301', due: 'Tomorrow', done: false },
    { task: 'Read Chapter 7 — Thermodynamics',   course: 'PHY201', due: 'Wed',     done: true  },
    { task: 'Group project meeting prep',        course: 'MGT410', due: 'Thu',     done: false },
  ]

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '140px 24px 80px',
      position: 'relative',
      zIndex: 1,
      textAlign: 'center',
    }}>
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        style={{
          ...glass, borderRadius: 100,
          padding: '7px 18px', marginBottom: 36,
          display: 'inline-flex', alignItems: 'center', gap: 7,
          fontSize: 11, letterSpacing: '0.1em',
          color: '#f0c060', fontWeight: 500,
        }}
      >
        <Sparkles size={11} /> NOW IN BETA — JOIN THE WAITLIST
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(48px, 7.5vw, 92px)',
          fontWeight: 300, lineHeight: 1.08,
          letterSpacing: '-0.01em',
          marginBottom: 16,
          color: 'rgba(255,255,255,0.95)',
        }}
      >
        Your academic life,<br />
        <em style={{
          fontStyle: 'italic', fontWeight: 400,
          background: 'linear-gradient(135deg, #a5b4fc, #e879f9, #67e8f9)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          beautifully organised.
        </em>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        style={{
          fontFamily: 'var(--font-body)', fontSize: 17, fontWeight: 300,
          color: 'rgba(255,255,255,0.55)', maxWidth: 460,
          lineHeight: 1.75, marginBottom: 48,
        }}
      >
        Komorebi brings your courses, deadlines, grades, and campus life
        into one luminous space — designed for the way students actually think.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.7 }}
        style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 72 }}
      >
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(99,102,241,0.55)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: '15px 34px', borderRadius: 16, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            color: '#fff', fontSize: 15, fontWeight: 500,
            fontFamily: 'var(--font-body)', letterSpacing: '0.02em',
            display: 'flex', alignItems: 'center', gap: 8,
            boxShadow: '0 4px 24px rgba(99,102,241,0.4)',
          }}
        >
          Start for Free <ArrowRight size={16} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          style={{
            padding: '15px 34px', borderRadius: 16, cursor: 'pointer',
            ...glass,
            color: 'rgba(255,255,255,0.9)', fontSize: 15, fontWeight: 400,
            fontFamily: 'var(--font-body)', letterSpacing: '0.02em',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          Watch Demo
        </motion.button>
      </motion.div>

      {/* Dashboard Preview Card */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.85, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: 'min(800px, 100%)',
          ...glassDark,
          borderRadius: 28,
          padding: 28,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Shimmer top line */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)',
        }} />

        {/* Stat Cards Row */}
        <div style={{
          display: 'flex',
          gap: 14,
          marginBottom: 18,
        }}>
          <StatCard label="GPA This Semester" value="3.85" delta="+0.12 vs last term" color="#7fffd4" delay={1.05} />
          <StatCard label="Assignments Due"   value="4"    delta="this week"           color="#f0c060" delay={1.15} />
          <StatCard label="Study Streak"      value="14d"  delta="personal best 🔥"   color="#e879f9" delay={1.25} />
        </div>

        {/* Task List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {tasks.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.35 + i * 0.1, duration: 0.5 }}
              style={{
                ...glass,
                borderRadius: 12,
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                opacity: item.done ? 0.45 : 1,
              }}
            >
              {/* Checkbox */}
              <div style={{
                width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                background: item.done
                  ? 'linear-gradient(135deg,#6366f1,#a855f7)'
                  : 'rgba(255,255,255,0.08)',
                border: item.done ? 'none' : '1.5px solid rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {item.done && <Star size={10} color="#fff" fill="#fff" />}
              </div>

              {/* Task name */}
              <span style={{
                flex: 1, fontSize: 13, color: 'rgba(255,255,255,0.9)',
                textDecoration: item.done ? 'line-through' : 'none',
                textAlign: 'left',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {item.task}
              </span>

              {/* Course badge */}
              <span style={{
                fontSize: 11, color: 'rgba(255,255,255,0.45)',
                padding: '3px 9px',
                background: 'rgba(255,255,255,0.07)',
                borderRadius: 6, flexShrink: 0,
              }}>
                {item.course}
              </span>

              {/* Due date */}
              <span style={{
                fontSize: 12, flexShrink: 0,
                color: item.due === 'Tomorrow' ? '#f0c060' : 'rgba(255,255,255,0.35)',
              }}>
                {item.due}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Features ─────────────────────────────────────────────── */
const features = [
  { icon: BookOpen,  title: 'Course Hub',      desc: 'All your syllabi, lecture notes, and resources in one intelligent, searchable space.',   color: '#6366f1' },
  { icon: Calendar,  title: 'Smart Schedule',  desc: 'A living calendar that understands exam seasons, syncs deadlines, and plans your week.',  color: '#a855f7' },
  { icon: BarChart2, title: 'Grade Tracker',   desc: 'Watch your GPA evolve in real time. Predict outcomes before results even come out.',       color: '#0ea5e9' },
  { icon: Users,     title: 'Study Groups',    desc: 'Find peers, form study circles, and collaborate without leaving your workspace.',          color: '#10b981' },
  { icon: Bell,      title: 'Smart Reminders', desc: 'Context-aware nudges that know when you study best and how you like to be reminded.',      color: '#f59e0b' },
  { icon: Sparkles,  title: 'AI Study Coach',  desc: 'An intelligent assistant that helps you break down complex topics and stay on track.',     color: '#e879f9' },
]

function Features() {
  return (
    <section style={{
      padding: '100px 24px',
      position: 'relative', zIndex: 1,
      maxWidth: 1100, margin: '0 auto',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: 64 }}
      >
        <div style={{
          fontSize: 11, letterSpacing: '0.15em',
          color: 'rgba(255,255,255,0.3)', marginBottom: 16, fontWeight: 500,
        }}>
          EVERYTHING YOU NEED
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(34px, 5vw, 56px)',
          fontWeight: 300, lineHeight: 1.12,
          color: 'rgba(255,255,255,0.95)',
        }}>
          Built for the student<br />
          <em style={{ fontStyle: 'italic' }}>in full motion.</em>
        </h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 20,
      }}>
        {features.map((f, i) => {
          const Icon = f.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              whileHover={{ y: -6 }}
              style={{
                ...glassDark, borderRadius: 24, padding: '32px 28px',
                cursor: 'default', position: 'relative', overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute', top: 0, left: '10%', right: '10%', height: 1,
                background: `linear-gradient(90deg, transparent, ${f.color}66, transparent)`,
              }} />
              <div style={{
                width: 46, height: 46, borderRadius: 14, marginBottom: 20,
                background: `${f.color}1a`,
                border: `1px solid ${f.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={20} color={f.color} />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400,
                marginBottom: 10, color: 'rgba(255,255,255,0.95)',
              }}>{f.title}</h3>
              <p style={{
                fontSize: 14, color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.75, fontWeight: 300,
              }}>{f.desc}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

/* ─── CTA Banner ───────────────────────────────────────────── */
function CTABanner() {
  return (
    <section style={{ padding: '60px 24px 120px', position: 'relative', zIndex: 1 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        style={{
          maxWidth: 780, margin: '0 auto', textAlign: 'center',
          ...glass, borderRadius: 32,
          padding: 'clamp(48px, 6vw, 80px) clamp(28px, 5vw, 64px)',
          position: 'relative', overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 32,
          background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.08), rgba(14,165,233,0.08))',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 300, lineHeight: 1.15, marginBottom: 16,
            color: 'rgba(255,255,255,0.95)',
          }}>
            Your best semester<br />
            <em style={{ fontStyle: 'italic', color: '#7fffd4' }}>starts here.</em>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.5)', fontSize: 16,
            lineHeight: 1.7, maxWidth: 400, margin: '0 auto 40px',
            fontWeight: 300,
          }}>
            Join thousands of students already on the waitlist. Komorebi launches this fall.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <input
              type="email"
              placeholder="your@university.edu"
              style={{
                borderRadius: 12, padding: '14px 20px',
                fontSize: 14, color: 'rgba(255,255,255,0.9)',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.15)',
                outline: 'none', width: 260,
                fontFamily: 'var(--font-body)',
              }}
            />
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              style={{
                padding: '14px 28px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                color: '#fff', fontSize: 14, fontWeight: 500,
                fontFamily: 'var(--font-body)',
                boxShadow: '0 4px 20px rgba(99,102,241,0.45)',
              }}
            >
              Notify Me
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Footer ───────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      position: 'relative', zIndex: 1,
      borderTop: '1px solid rgba(255,255,255,0.07)',
      padding: '28px 40px',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <GraduationCap size={16} color="#6366f1" />
        <span style={{
          fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 500,
          color: 'rgba(255,255,255,0.85)',
        }}>Komorebi</span>
      </div>
      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>
        © 2026 Komorebi. Crafted with care for students everywhere.
      </span>
    </footer>
  )
}

/* ─── Root Page ────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <OrbField />
      <Navbar />
      <Hero />
      <Features />
      <CTABanner />
      <Footer />
    </div>
  )
}