import { LOGO_RATIO } from '../constants'

export default function Logo({ size = 28 }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-white">
      <img
        src="/logo-mark.webp"
        width={Math.round(size * LOGO_RATIO)}
        height={size}
        alt=""
        style={{ height: size }}
        className="w-auto select-none"
      />
      <span>m4xmudovv</span>
    </span>
  )
}
