import { m } from 'motion/react'
export default function Reveal({ children, delay = 0, y = 28, className = '' }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  )
}
