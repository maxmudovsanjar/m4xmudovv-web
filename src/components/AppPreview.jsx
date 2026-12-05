export default function AppPreview({ src, alt, float = true, priority = false }) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-16 -z-10 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,.09), transparent)' }} />
      <div className={`${float ? 'float-y ' : ''}glass-flat rounded-[1.75rem] p-2 shadow-[0_40px_120px_-20px_rgba(255,255,255,0.14)]`}>
        <img src={src} alt={alt} width="1600" height="900" decoding="async" loading={priority ? 'eager' : 'lazy'} className="block h-auto w-full rounded-[1.25rem]" />
      </div>
    </div>
  )
}
