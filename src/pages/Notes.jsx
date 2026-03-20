import { motion } from 'framer-motion'
import { BookOpen, Wrench } from 'lucide-react'
const glass = { background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)' }
export default function Notes() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', padding: '48px 40px' }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ maxWidth: 600 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: '#a855f71a', border: '1px solid #a855f744', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BookOpen size={22} color="#a855f7" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 300, color: 'rgba(255,255,255,0.95)' }}>Notes</h1>
        </div>
        <div style={{ ...glass, borderRadius: 20, padding: '32px', textAlign: 'center' }}>
          <Wrench size={32} color="rgba(255,255,255,0.2)" style={{ marginBottom: 16 }} />
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, fontWeight: 300 }}>All your subject notes in one place. Upload PDFs, images, and documents.</p>
          <div style={{ marginTop: 20, display: 'inline-block', padding: '6px 16px', borderRadius: 100, background: '#a855f71a', border: '1px solid #a855f733', fontSize: 12, color: '#a855f7', letterSpacing: '0.06em', fontFamily: 'var(--font-body)' }}>COMING IN PHASE 2</div>
        </div>
      </motion.div>
    </div>
  )
}