import { Link } from 'react-router-dom'

/** The B mark: a white letter on a teal tile with a status light. */
export function BrandMark({ size = 34, className = '' }) {
  return (
    <img
      src="/brand-mark.png"
      alt=""
      width={size}
      height={size}
      className={`block shrink-0 rounded-[26%] ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

export default function Brand({ to = '/', size = 34, registered = false, className = '' }) {
  return (
    <Link
      to={to}
      aria-label="Blyskode home"
      className={`inline-flex items-center gap-[11px] font-display text-[16px] font-bold tracking-[-0.03em] text-ink ${className}`}
    >
      <BrandMark size={size} />
      <span>
        Blys<span className="text-signal">kode</span>
        {registered && <sup className="ml-0.5 text-[12px] font-medium text-faint">®</sup>}
      </span>
    </Link>
  )
}
