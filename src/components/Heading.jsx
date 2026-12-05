import { Fragment } from 'react'
import { motion } from 'motion/react'

// Word-by-word reveal for section headings; a snow cap settles on each word afterwards.
export default function Heading({ children, as = 'h2', className = '' }) {
  const Tag = motion[as]
  const text = String(children)
  return (
    <Tag className={className} aria-label={text} initial="h" whileInView="v" viewport={{ once: true, margin: '-80px' }} variants={{ h: {}, v: { transition: { staggerChildren: 0.07 } } }}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>{i > 0 && ' '}
          <span aria-hidden="true" className="relative inline-block align-bottom">
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span className="inline-block" variants={{ h: { y: '110%' }, v: { y: 0 } }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            </span>
            <motion.i className={`snow-cap ${i % 2 ? 'snow-b' : ''}`} variants={{ h: { opacity: 0, scaleY: 0 }, v: { opacity: 1, scaleY: 1, transition: { delay: 0.7 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }} />
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
