import { Fragment } from 'react'
import { m } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

// Clean masked word reveal with subtle text glow, keeping letters razor-sharp with zero distortion.
export default function Heading({ children, as = 'h2', className = '' }) {
  const Tag = m[as]
  const text = String(children)

  return (
    <Tag
      className={`text-glow ${className}`}
      aria-label={text}
      initial="h"
      whileInView="v"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ h: {}, v: { transition: { staggerChildren: 0.045 } } }}
    >
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <m.span
              className="inline-block"
              variants={{ h: { y: '105%', opacity: 0 }, v: { y: 0, opacity: 1 } }}
              transition={{ duration: 0.62, ease }}
            >
              {w}
            </m.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
