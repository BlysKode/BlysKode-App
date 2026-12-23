import { Link } from 'react-router-dom'

export function BrandMark({ size = 34, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true" className={className}>
      <path fill="#bba6ff" d="M9 2h16c10 0 10 13-1 15H4z" />
      <path fill="#8962ff" d="M4 19h21c11 0 8 15-3 15H0z" />
      <path fill="#080812" d="M16 8h8l-1 3h-8zm-4 17h11l-1 3H11z" />
    </svg>
  )
}

export default function Brand({ to = '/', size = 34, registered = false, className = '' }) {
  return (
    <Link
      to={to}
      aria-label="Blyskode home"
      className={`inline-flex items-center gap-[11px] font-display text-[22px] font-bold tracking-[-0.03em] text-ink ${className}`}
    >
      <BrandMark size={size} />
      <span>
        Blyskode
        {registered && <sup className="ml-0.5 text-[12px] font-medium text-faint">®</sup>}
      </span>
    </Link>
  )
}
