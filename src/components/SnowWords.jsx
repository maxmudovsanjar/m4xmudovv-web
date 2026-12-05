import { Fragment } from 'react'
import { motion } from 'motion/react'

// Hero headline words, each with a small snow cap that settles on top after the entrance.
export default function SnowWords({ text, delay = 1.3, inner = '' }) {
  return text.split(' ').map((w, i) => (
    <Fragment key={i}>{i > 0 && ' '}
      <span className="relative inline-block">
        <span className={inner}>{w}</span>
        <motion.i aria-hidden="true" className={`snow-cap ${i % 2 ? 'snow-b' : ''}`} initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ delay: delay + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
      </span>
    </Fragment>
  ))
}
