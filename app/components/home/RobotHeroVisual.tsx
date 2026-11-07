import PlatformGlyph, {
  type PlatformKind,
} from "@/components/home/PlatformGlyph"
import RobotMascot from "@/components/home/RobotMascot"

const platforms: Array<{
  kind: PlatformKind
  name: string
  short: string
}> = [
  { kind: "mt4", name: "MetaTrader 4", short: "MT4" },
  { kind: "mt5", name: "MetaTrader 5", short: "MT5" },
  { kind: "tradingview", name: "TradingView", short: "Pine Script" },
  { kind: "pine", name: "Pine Script", short: "Indicators" },
]

const backdropCandles = [
  { x: 48, open: 350, close: 318, high: 298, low: 370, up: true },
  { x: 82, open: 318, close: 334, high: 304, low: 350, up: false },
  { x: 116, open: 334, close: 300, high: 286, low: 348, up: true },
  { x: 150, open: 300, close: 312, high: 284, low: 326, up: false },
  { x: 184, open: 312, close: 270, high: 254, low: 324, up: true },
  { x: 218, open: 270, close: 286, high: 256, low: 300, up: false },
  { x: 252, open: 286, close: 246, high: 228, low: 294, up: true },
  { x: 286, open: 246, close: 262, high: 232, low: 278, up: false },
  { x: 320, open: 262, close: 216, high: 198, low: 270, up: true },
  { x: 354, open: 216, close: 232, high: 200, low: 248, up: false },
  { x: 388, open: 232, close: 190, high: 174, low: 242, up: true },
  { x: 422, open: 190, close: 206, high: 178, low: 222, up: false },
  { x: 456, open: 206, close: 164, high: 148, low: 214, up: true },
  { x: 490, open: 164, close: 182, high: 150, low: 198, up: false },
  { x: 524, open: 182, close: 140, high: 124, low: 190, up: true },
  { x: 558, open: 140, close: 156, high: 126, low: 172, up: false },
  { x: 592, open: 156, close: 118, high: 102, low: 164, up: true },
  { x: 626, open: 118, close: 134, high: 104, low: 150, up: false },
  { x: 660, open: 134, close: 94, high: 78, low: 142, up: true },
]

const terminalCandles = [
  { x: 26, open: 150, close: 132, high: 120, low: 160, up: true },
  { x: 48, open: 132, close: 142, high: 124, low: 152, up: false },
  { x: 70, open: 142, close: 118, high: 106, low: 150, up: true },
  { x: 92, open: 118, close: 128, high: 110, low: 138, up: false },
  { x: 114, open: 128, close: 104, high: 92, low: 136, up: true },
  { x: 136, open: 104, close: 114, high: 96, low: 124, up: false },
  { x: 158, open: 114, close: 88, high: 76, low: 122, up: true },
  { x: 180, open: 88, close: 98, high: 80, low: 108, up: false },
  { x: 202, open: 98, close: 72, high: 60, low: 106, up: true },
  { x: 224, open: 72, close: 82, high: 64, low: 92, up: false },
  { x: 246, open: 82, close: 56, high: 44, low: 90, up: true },
  { x: 268, open: 56, close: 66, high: 48, low: 76, up: false },
  { x: 290, open: 66, close: 42, high: 30, low: 74, up: true },
  { x: 312, open: 42, close: 52, high: 34, low: 62, up: false },
  { x: 334, open: 52, close: 30, high: 18, low: 60, up: true },
  { x: 356, open: 30, close: 40, high: 22, low: 50, up: false },
  { x: 378, open: 40, close: 20, high: 10, low: 48, up: true },
  { x: 400, open: 20, close: 30, high: 12, low: 40, up: false },
]

function PlatformCard({
  platform,
  compact = false,
}: {
  platform: (typeof platforms)[number]
  compact?: boolean
}) {
  return (
    <div
      className={`group flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0C1C28]/85 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-emerald/30 hover:bg-[#102431]/90 ${
        compact ? "p-2.5" : "p-3.5 lg:hover:-translate-x-1"
      }`}
    >
      <PlatformGlyph kind={platform.kind} />
      <div className="min-w-0">
        <p className="truncate text-[13px] font-semibold text-ink">
          {platform.name}
        </p>
        <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-ink-muted">
          {platform.short}
        </p>
      </div>
      <span
        aria-hidden="true"
        className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-emerald shadow-[0_0_8px_rgba(32,230,160,0.8)]"
      />
    </div>
  )
}

function ChartBackdrop() {
  return (
    <svg
      viewBox="0 0 720 560"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mfa-chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#20E6A0" stopOpacity="0.16" />
          <stop offset="1" stopColor="#20E6A0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mfa-chart-line" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#24CEDB" stopOpacity="0.25" />
          <stop offset="0.55" stopColor="#20E6A0" stopOpacity="0.75" />
          <stop offset="1" stopColor="#20E6A0" stopOpacity="0.25" />
        </linearGradient>
        <filter
          id="mfa-chart-glow"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g stroke="#B6C5D3" strokeOpacity="0.065" strokeWidth="1">
        <path d="M40 80 H680 M40 160 H680 M40 240 H680 M40 320 H680 M40 400 H680 M40 480 H680" />
        <path d="M80 40 V520 M160 40 V520 M240 40 V520 M320 40 V520 M400 40 V520 M480 40 V520 M560 40 V520 M640 40 V520" />
      </g>

      <text
        x="44"
        y="64"
        fontFamily="Fira Code, Consolas, monospace"
        fontSize="9"
        letterSpacing="2"
        fill="#B6C5D3"
        opacity="0.32"
      >
        EURUSD · H1
      </text>
      <text
        x="676"
        y="64"
        textAnchor="end"
        fontFamily="Fira Code, Consolas, monospace"
        fontSize="8"
        letterSpacing="1.5"
        fill="#20E6A0"
        opacity="0.45"
      >
        MFA // MARKET VIEW
      </text>

      <path
        d="M34 436 C108 398 156 356 226 366 C296 376 332 292 400 278 C470 264 524 204 686 132 L686 520 L34 520 Z"
        fill="url(#mfa-chart-fill)"
        opacity="0.8"
      />
      <path
        d="M34 436 C108 398 156 356 226 366 C296 376 332 292 400 278 C470 264 524 204 686 132"
        stroke="url(#mfa-chart-line)"
        strokeWidth="2.2"
        strokeLinecap="round"
        filter="url(#mfa-chart-glow)"
        opacity="0.65"
      />

      <g opacity="0.42">
        {backdropCandles.map((candle) => {
          const top = Math.min(candle.open, candle.close)
          const height = Math.abs(candle.open - candle.close)
          return (
            <g key={candle.x}>
              <path
                d={`M${candle.x} ${candle.high} V${candle.low}`}
                stroke={candle.up ? "#20E6A0" : "#F05B6A"}
                strokeWidth="1.3"
                strokeOpacity="0.55"
              />
              <rect
                x={candle.x - 5}
                y={top}
                width="10"
                height={height}
                rx="1.5"
                fill={candle.up ? "#20E6A0" : "#F05B6A"}
                fillOpacity="0.34"
                stroke={candle.up ? "#20E6A0" : "#F05B6A"}
                strokeOpacity="0.45"
              />
            </g>
          )
        })}
      </g>

      <g opacity="0.3">
        <path d="M44 500 H676" stroke="#20E6A0" strokeDasharray="3 7" />
        <circle cx="686" cy="132" r="3" fill="#20E6A0" filter="url(#mfa-chart-glow)" />
      </g>
    </svg>
  )
}

function LaptopTerminal() {
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-[1%] right-[-7%] z-10 w-[94%] origin-bottom-right [transform:perspective(1400px)_rotateY(-13deg)_rotateX(4deg)_rotateZ(-2deg)]"
    >
      <div className="rounded-t-2xl border border-slate-500/30 bg-[#091018] p-1.5 shadow-[0_35px_90px_rgba(0,0,0,0.7)] sm:p-2">
        <div className="overflow-hidden rounded-xl border border-white/5 bg-[#030A0F]">
          <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
            <div className="flex gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F05B6A]/70" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4C95D]/70" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald/70" />
            </div>
            <span className="font-mono text-[6px] uppercase tracking-[0.18em] text-slate-500 sm:text-[7px]">
              MFA Terminal · Strategy Loaded
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald shadow-[0_0_8px_rgba(32,230,160,0.8)]" />
          </div>

          <svg
            viewBox="0 0 440 250"
            className="h-auto w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="mfa-terminal-fill" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#20E6A0" stopOpacity="0.16" />
                <stop offset="1" stopColor="#20E6A0" stopOpacity="0" />
              </linearGradient>
              <filter
                id="mfa-terminal-glow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="440" height="250" fill="#030A0F" />

            <g stroke="#B6C5D3" strokeOpacity="0.07" strokeWidth="0.8">
              <path d="M12 40 H428 M12 80 H428 M12 120 H428 M12 160 H428 M12 200 H428" />
              <path d="M40 10 V210 M100 10 V210 M160 10 V210 M220 10 V210 M280 10 V210 M340 10 V210 M400 10 V210" />
            </g>

            <text
              x="16"
              y="24"
              fontFamily="Fira Code, Consolas, monospace"
              fontSize="7"
              letterSpacing="1.4"
              fill="#B6C5D3"
              opacity="0.4"
            >
              EURUSD · H1 · ALGO EXECUTION
            </text>
            <text
              x="424"
              y="24"
              textAnchor="end"
              fontFamily="Fira Code, Consolas, monospace"
              fontSize="7"
              letterSpacing="1.2"
              fill="#20E6A0"
              opacity="0.65"
            >
              1.0842
            </text>

            <path
              d="M18 190 C58 172 82 182 112 154 C142 126 166 140 196 112 C226 84 252 96 282 70 C312 44 344 56 424 30 L424 214 L18 214 Z"
              fill="url(#mfa-terminal-fill)"
            />
            <path
              d="M18 190 C58 172 82 182 112 154 C142 126 166 140 196 112 C226 84 252 96 282 70 C312 44 344 56 424 30"
              stroke="#20E6A0"
              strokeWidth="1.6"
              strokeLinecap="round"
              filter="url(#mfa-terminal-glow)"
              opacity="0.8"
            />
            <path
              d="M18 178 C58 160 82 170 112 142 C142 114 166 128 196 100 C226 72 252 84 282 58 C312 32 344 44 424 18"
              stroke="#24CEDB"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.35"
            />

            <g opacity="0.9">
              {terminalCandles.map((candle) => {
                const top = Math.min(candle.open, candle.close)
                const height = Math.max(Math.abs(candle.open - candle.close), 3)
                return (
                  <g key={candle.x}>
                    <path
                      d={`M${candle.x} ${candle.high} V${candle.low}`}
                      stroke={candle.up ? "#20E6A0" : "#F05B6A"}
                      strokeWidth="1"
                      strokeOpacity="0.75"
                    />
                    <rect
                      x={candle.x - 3.5}
                      y={top}
                      width="7"
                      height={height}
                      rx="1"
                      fill={candle.up ? "#20E6A0" : "#F05B6A"}
                      fillOpacity={candle.up ? "0.65" : "0.55"}
                    />
                  </g>
                )
              })}
            </g>

            <g opacity="0.35">
              {terminalCandles.map((candle) => {
                const volume = 4 + ((candle.x * 7) % 18)
                return (
                  <rect
                    key={`vol-${candle.x}`}
                    x={candle.x - 3}
                    y={242 - volume}
                    width="6"
                    height={volume}
                    rx="1"
                    fill={candle.up ? "#20E6A0" : "#F05B6A"}
                  />
                )
              })}
            </g>

            <path
              d="M12 110 H428"
              stroke="#24CEDB"
              strokeOpacity="0.25"
              strokeDasharray="3 6"
            />
            <rect x="352" y="101" width="52" height="14" rx="3" fill="#20E6A0" fillOpacity="0.14" />
            <text
              x="378"
              y="111"
              textAnchor="middle"
              fontFamily="Fira Code, Consolas, monospace"
              fontSize="6.5"
              letterSpacing="0.8"
              fill="#20E6A0"
            >
              BUY 1.0842
            </text>

            <g fontFamily="Fira Code, Consolas, monospace" fontSize="6" fill="#B6C5D3" opacity="0.32">
              <text x="428" y="72" textAnchor="end">1.0860</text>
              <text x="428" y="132" textAnchor="end">1.0840</text>
              <text x="428" y="192" textAnchor="end">1.0820</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mx-auto h-2.5 w-[108%] -translate-x-[4%] rounded-b-[12px] border-x border-b border-slate-500/30 bg-gradient-to-b from-slate-500/80 to-slate-800 shadow-[0_18px_30px_rgba(0,0,0,0.55)]" />
      <div className="mx-auto h-1 w-[32%] rounded-b-full bg-slate-700/70" />
    </div>
  )
}

export default function RobotHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div className="relative h-[440px] w-full sm:h-[540px] lg:h-[610px]">
        {/* Ambient lighting */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[78%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/[0.075] blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-1/4 h-[42%] w-[42%] rounded-full bg-cyan/[0.055] blur-[90px]"
        />

        <ChartBackdrop />
        <LaptopTerminal />

        {/* Robot mascot */}
        <div className="absolute inset-0 z-20 flex items-end justify-center">
          <RobotMascot className="h-full w-auto max-w-full -translate-x-[1%] drop-shadow-[0_30px_50px_rgba(0,0,0,0.55)] lg:-translate-x-[6%]" />
        </div>

        {/* Floating platform cards — desktop */}
        <div className="absolute right-0 top-[6%] z-30 hidden w-[188px] flex-col gap-3 lg:flex">
          {platforms.map((platform) => (
            <PlatformCard key={platform.kind} platform={platform} />
          ))}
        </div>

        {/* Soft floor glow */}
        <div
          aria-hidden="true"
          className="absolute bottom-[3%] left-1/2 h-10 w-[62%] -translate-x-1/2 rounded-[100%] bg-emerald/10 blur-2xl"
        />
      </div>

      {/* Platform cards — mobile / tablet */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 lg:hidden">
        {platforms.map((platform) => (
          <PlatformCard key={platform.kind} platform={platform} compact />
        ))}
      </div>
    </div>
  )
}
