import { Link } from 'react-router-dom'

/** A bold B on the brand gradient, with a status light in the corner. */
export function BrandMark({ size = 40, className = '' }) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center rounded-[26%] bg-linear-to-br from-grad-from to-grad-to font-extrabold text-white ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.6, lineHeight: 1 }}
      aria-hidden="true"
    >
      B
      <span className="absolute top-[12%] right-[12%] size-[18%] rounded-full bg-[#67e8f9]" />
    </span>
  )
}

export default function Brand({ to = '/', size = 40, className = '' }) {
  return (
    <Link
      to={to}
      aria-label="Blyskode home"
      className={`inline-flex items-center gap-3 font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-ink ${className}`}
    >
      <BrandMark size={size} />
      <span>
        Blys<span className="text-signal">kode</span>
      </span>
    </Link>
  )
}
