import { SnowCap, FrostLayer } from './Winter'

export default function AppPreview({ src, alt, priority = false }) {
  return (
    <div className="relative mx-auto max-w-[1160px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -top-12 bottom-10 -z-10 rounded-full opacity-85"
        style={{ background: 'radial-gradient(closest-side, rgba(255, 255, 255, 0.09), transparent)' }}
      />
      <div className="surface-elevated ice-edge relative overflow-hidden rounded-2xl p-1.5 shadow-[0_32px_90px_-20px_rgba(255,255,255,0.12)] sm:rounded-[1.5rem] sm:p-2">
        <img
          src={src}
          alt={alt}
          width="1600"
          height="900"
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          className="block aspect-video h-auto w-full rounded-xl object-cover sm:rounded-[1.1rem]"
        />
        <FrostLayer size={150} delay={2} />
      </div>
      <SnowCap seed="hero-frame" h={20} inset={26} />
    </div>
  )
}
