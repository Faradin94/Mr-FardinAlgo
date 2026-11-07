export type PlatformKind = "mt4" | "mt5" | "tradingview" | "pine"

export default function PlatformGlyph({ kind }: { kind: PlatformKind }) {
  if (kind === "mt4" || kind === "mt5") {
    const version = kind === "mt4" ? "4" : "5"
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient
            id={`mfa-mt-${version}`}
            x1="4"
            y1="4"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#3BB6F5" />
            <stop offset="1" stopColor="#20E6A0" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" fill={`url(#mfa-mt-${version})`} />
        <path
          d="M9 26 L14 15 L19.5 23 L25 12 L31 26"
          stroke="#041018"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="31" cy="31" r="7.2" fill="#041018" />
        <text
          x="31"
          y="34"
          textAnchor="middle"
          fontFamily="Inter, Segoe UI, sans-serif"
          fontSize="7.5"
          fontWeight="800"
          fill="#F5F7FA"
        >
          {version}
        </text>
      </svg>
    )
  }

  if (kind === "tradingview") {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill="#0A0F14"
          stroke="#24CEDB"
          strokeOpacity="0.3"
        />
        <path
          d="M9 13 L20 30 L31 13"
          stroke="#F5F7FA"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="20" cy="21" r="2.5" fill="#24CEDB" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        fill="#0B241D"
        stroke="#20E6A0"
        strokeOpacity="0.3"
      />
      <path d="M20 7 L29 20 H24.5 L32 30 H8 L15.5 20 H11 Z" fill="#20E6A0" />
      <rect
        x="18.5"
        y="29"
        width="3"
        height="5"
        rx="1.5"
        fill="#B6C5D3"
        opacity="0.7"
      />
    </svg>
  )
}
