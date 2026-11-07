import Link from "next/link"

interface BrandLogoProps {
  href?: string
  showTagline?: boolean
  className?: string
}

/**
 * Candlestick-inspired brand mark used in the header and footer.
 */
export function BrandIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="12"
        fill="#0B1925"
        stroke="#1E3340"
      />
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="12"
        fill="url(#mfa-brand-glow)"
        fillOpacity="0.35"
      />
      <path
        d="M13 31.5V22.5M13 18.5V15"
        stroke="#20E6A0"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="10.2" y="20.5" width="5.6" height="9" rx="1.4" fill="#20E6A0" />
      <path
        d="M22 28.5V19.5M22 15.5V12"
        stroke="#24CEDB"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x="19.2"
        y="17.5"
        width="5.6"
        height="9"
        rx="1.4"
        fill="#24CEDB"
      />
      <path
        d="M31 25.5V16.5M31 12.5V9"
        stroke="#20E6A0"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x="28.2"
        y="14.5"
        width="5.6"
        height="9"
        rx="1.4"
        fill="#20E6A0"
      />
      <path
        d="M10 33.5C15 32.5 18 29.5 22 30.5C26 31.5 28 27.5 34 25.5"
        stroke="#F5F7FA"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="2.5 2.5"
      />
      <defs>
        <radialGradient
          id="mfa-brand-glow"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(22 22) rotate(90) scale(21)"
        >
          <stop stopColor="#20E6A0" stopOpacity="0.18" />
          <stop offset="1" stopColor="#20E6A0" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

export default function BrandLogo({
  href = "/",
  showTagline = true,
  className = "",
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label="Mr.FardinAlgo homepage"
      className={`group flex items-center gap-3 ${className}`}
    >
      <BrandIcon className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="flex min-w-0 flex-col">
        <span className="text-[1.32rem] font-bold leading-none tracking-[-0.03em] text-ink">
          Mr.Fardin<span className="text-emerald">Algo</span>
        </span>
        {showTagline && (
          <span className="mt-1 hidden text-[8.5px] font-medium uppercase leading-none tracking-[0.19em] text-ink-muted sm:block">
            Custom Trading Software Development
          </span>
        )}
      </span>
    </Link>
  )
}
