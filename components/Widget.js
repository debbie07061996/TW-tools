import { motion } from 'framer-motion'

const ACCENTS = {
  green: '#7D9B7A',
  warm: '#C47A5A',
  blue: '#8A9BAA',
  gray: '#B5A898',
}

export default function Widget({ id, title, icon, children, accent = 'green' }) {
  const color = ACCENTS[accent] || ACCENTS.green

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22 }}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderLeft: `3px solid ${color}`,
        borderRadius: '16px',
        boxShadow: '0 2px 12px var(--shadow)',
        overflow: 'hidden',
        transition: 'box-shadow 0.2s ease',
      }}
      onHoverStart={e => {
        e.currentTarget.style.boxShadow = '0 8px 28px var(--shadow-md)'
      }}
      onHoverEnd={e => {
        e.currentTarget.style.boxShadow = '0 2px 12px var(--shadow)'
      }}
    >
      {title && (
        <div
          className="flex items-center gap-2 px-5 py-3"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          {icon && <span className="text-sm">{icon}</span>}
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
            {title}
          </h3>
        </div>
      )}
      <div className="p-5">{children}</div>
    </motion.div>
  )
}
