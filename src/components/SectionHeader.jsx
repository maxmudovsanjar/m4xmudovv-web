import Reveal from './Reveal'
import Heading from './Heading'

// One header style for every section: eyebrow, title, lead.
export default function SectionHeader({ eyebrow, title, children, align = 'center', className = '' }) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{eyebrow}</p>
      <Heading className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl">{title}</Heading>
      <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">{children}</p>
    </Reveal>
  )
}
