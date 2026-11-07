/**
 * Premium metallic robot mascot for the Mr.FardinAlgo hero.
 *
 * Built as an inline SVG so it stays crisp at every breakpoint, needs no
 * external image asset, and can carry the brand wordmark on its chest.
 */
export default function RobotMascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Mr.FardinAlgo metallic trading robot mascot"
    >
      <defs>
        <linearGradient id="mfa-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.16" stopColor="#E9F0F6" />
          <stop offset="0.38" stopColor="#C0CDD8" />
          <stop offset="0.62" stopColor="#8796A3" />
          <stop offset="0.82" stopColor="#4F5D69" />
          <stop offset="1" stopColor="#2A3640" />
        </linearGradient>

        <linearGradient id="mfa-silver-vertical" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9FCFF" />
          <stop offset="0.32" stopColor="#CFDAE3" />
          <stop offset="0.68" stopColor="#8B9AA7" />
          <stop offset="1" stopColor="#46535E" />
        </linearGradient>

        <linearGradient id="mfa-graphite" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3A4854" />
          <stop offset="0.48" stopColor="#17232D" />
          <stop offset="1" stopColor="#070D12" />
        </linearGradient>

        <linearGradient id="mfa-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#26343F" />
          <stop offset="1" stopColor="#070D12" />
        </linearGradient>

        <linearGradient id="mfa-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E0FFF5" />
          <stop offset="0.28" stopColor="#6BFFCC" />
          <stop offset="0.68" stopColor="#20E6A0" />
          <stop offset="1" stopColor="#0B8F65" />
        </linearGradient>

        <linearGradient id="mfa-chest" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1A22" />
          <stop offset="1" stopColor="#03080C" />
        </linearGradient>

        <radialGradient
          id="mfa-ambient"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(280 350) rotate(90) scale(280 210)"
        >
          <stop stopColor="#20E6A0" stopOpacity="0.2" />
          <stop offset="0.55" stopColor="#24CEDB" stopOpacity="0.06" />
          <stop offset="1" stopColor="#20E6A0" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id="mfa-bottom-fade"
          x1="0"
          y1="470"
          x2="0"
          y2="650"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <mask id="mfa-fade-mask" maskUnits="userSpaceOnUse">
          <rect x="0" y="450" width="560" height="250" fill="url(#mfa-bottom-fade)" />
        </mask>

        <filter
          id="mfa-glow"
          x="-70%"
          y="-70%"
          width="240%"
          height="240%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter
          id="mfa-shadow"
          x="-25%"
          y="-15%"
          width="150%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="22"
            floodColor="#000000"
            floodOpacity="0.55"
          />
        </filter>
      </defs>

      {/* Ambient emerald light behind the robot */}
      <ellipse cx="280" cy="350" rx="250" ry="300" fill="url(#mfa-ambient)" />

      <g filter="url(#mfa-shadow)">
        {/* Lower body, fading into the hero background */}
        <g mask="url(#mfa-fade-mask)">
          <path
            d="M196 506 L364 506 L386 574 C352 602 208 602 174 574 Z"
            fill="url(#mfa-silver)"
            stroke="#5C6B78"
            strokeWidth="1.5"
          />
          <path
            d="M218 520 C252 528 308 528 342 520"
            stroke="#FFFFFF"
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M230 542 C258 548 302 548 330 542"
            stroke="#20E6A0"
            strokeOpacity="0.2"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M210 566 C248 576 312 576 350 566"
            stroke="#5C6B78"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </g>

        {/* Waist */}
        <path
          d="M170 476 C220 498 340 498 390 476 L396 512 C350 530 210 530 164 512 Z"
          fill="url(#mfa-graphite)"
          stroke="#3B4B58"
          strokeWidth="1.5"
        />
        <path
          d="M190 496 C234 510 326 510 370 496"
          stroke="#20E6A0"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />

        {/* Main torso */}
        <path
          d="M178 262 C212 240 348 240 382 262 L416 434 C412 474 384 498 346 506 L214 506 C176 498 148 474 144 434 Z"
          fill="url(#mfa-silver)"
          stroke="#71808D"
          strokeWidth="1.5"
        />

        {/* Dark side plates */}
        <path
          d="M178 262 C162 290 154 330 158 372 L170 452 C184 468 200 474 218 476 L204 270 Z"
          fill="#1A2732"
          opacity="0.5"
        />
        <path
          d="M382 262 C398 290 406 330 402 372 L390 452 C376 468 360 474 342 476 L356 270 Z"
          fill="#1A2732"
          opacity="0.5"
        />

        {/* Collar highlight */}
        <path
          d="M210 272 C250 256 310 256 350 272"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M214 264 C254 248 306 248 346 264"
          stroke="#20E6A0"
          strokeOpacity="0.18"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Chest side plates */}
        <path
          d="M190 290 L216 278 L224 334 L196 352 Z"
          fill="#F1F7FB"
          opacity="0.28"
        />
        <path
          d="M370 290 L344 278 L336 334 L364 352 Z"
          fill="#F1F7FB"
          opacity="0.28"
        />
        <path
          d="M198 348 L206 300"
          stroke="#20E6A0"
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
        <path
          d="M362 348 L354 300"
          stroke="#20E6A0"
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />

        {/* Chest display / branding */}
        <rect
          x="220"
          y="286"
          width="120"
          height="106"
          rx="16"
          fill="url(#mfa-chest)"
          stroke="#1C303C"
          strokeWidth="1.5"
        />
        <rect
          x="225"
          y="291"
          width="110"
          height="96"
          rx="12"
          stroke="#20E6A0"
          strokeOpacity="0.12"
        />

        <g transform="translate(236 300)">
          <path
            d="M6 22V14M6 10V6"
            stroke="#20E6A0"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <rect x="3.5" y="12" width="5" height="8" rx="1" fill="#20E6A0" />
          <path
            d="M17 24V15M17 11V7"
            stroke="#24CEDB"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <rect x="14.5" y="13" width="5" height="8" rx="1" fill="#24CEDB" />
          <path
            d="M28 20V12M28 8V4"
            stroke="#20E6A0"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <rect x="25.5" y="10" width="5" height="8" rx="1" fill="#20E6A0" />
        </g>

        <text
          x="280"
          y="340"
          textAnchor="middle"
          fontFamily="Inter, Segoe UI, sans-serif"
          fontSize="13"
          fontWeight="700"
          fill="#F5F7FA"
        >
          Mr.Fardin
          <tspan fill="#20E6A0">Algo</tspan>
        </text>
        <text
          x="280"
          y="353"
          textAnchor="middle"
          fontFamily="Inter, Segoe UI, sans-serif"
          fontSize="6.2"
          fontWeight="600"
          letterSpacing="1.35"
          fill="#8EA2B1"
        >
          CUSTOM TRADING SOFTWARE
        </text>

        <rect x="244" y="368" width="72" height="4" rx="2" fill="#102431" />
        <rect
          x="244"
          y="368"
          width="46"
          height="4"
          rx="2"
          fill="#20E6A0"
          opacity="0.85"
        />
        <circle
          cx="329"
          cy="370"
          r="2.5"
          fill="#20E6A0"
          filter="url(#mfa-glow)"
        />

        {/* Torso vents */}
        <path
          d="M204 414 H250 M204 426 H250 M310 414 H356 M310 426 H356"
          stroke="#5C6B78"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Shoulders / pauldrons */}
        <g id="mfa-pauldron">
          <path
            d="M152 286 C124 298 108 330 104 370 L106 410 C132 426 162 420 180 400 L190 334 Z"
            fill="url(#mfa-silver)"
            stroke="#71808D"
            strokeWidth="1.5"
          />
          <path
            d="M152 286 C132 296 118 322 112 354 L114 394 C134 406 154 402 168 388 L178 332 Z"
            fill="url(#mfa-graphite)"
            opacity="0.5"
          />
          <path
            d="M118 330 C126 312 138 300 154 294"
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle
            cx="132"
            cy="368"
            r="5"
            fill="#20E6A0"
            opacity="0.75"
            filter="url(#mfa-glow)"
          />
          <path
            d="M114 394 C130 402 148 400 160 390"
            stroke="#20E6A0"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        </g>
        <use
          href="#mfa-pauldron"
          transform="translate(560 0) scale(-1 1)"
        />

        {/* Neck */}
        <path
          d="M248 214 L312 214 L322 250 L238 250 Z"
          fill="url(#mfa-dark)"
          stroke="#26343F"
          strokeWidth="1.5"
        />
        <path
          d="M254 224 H306 M252 234 H308 M250 244 H310"
          stroke="#3B4B58"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M224 242 L336 242 L350 268 L210 268 Z"
          fill="url(#mfa-graphite)"
          stroke="#3B4B58"
          strokeWidth="1.5"
        />
        <path
          d="M236 250 L324 250"
          stroke="#20E6A0"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />

        {/* Arms */}
        <g>
          {/* Upper arms */}
          <path
            d="M132 354 C116 394 124 434 152 456"
            stroke="#0A1219"
            strokeWidth="54"
            strokeLinecap="round"
          />
          <path
            d="M132 354 C116 394 124 434 152 456"
            stroke="url(#mfa-silver-vertical)"
            strokeWidth="42"
            strokeLinecap="round"
          />
          <path
            d="M122 372 C118 398 124 424 140 442"
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <path
            d="M428 354 C444 394 436 434 408 456"
            stroke="#0A1219"
            strokeWidth="54"
            strokeLinecap="round"
          />
          <path
            d="M428 354 C444 394 436 434 408 456"
            stroke="url(#mfa-silver-vertical)"
            strokeWidth="42"
            strokeLinecap="round"
          />
          <path
            d="M438 372 C442 398 436 424 420 442"
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Back forearm, crossing left to right */}
          <path
            d="M152 456 C190 490 250 498 310 484 L374 462"
            stroke="#0A1219"
            strokeWidth="52"
            strokeLinecap="round"
          />
          <path
            d="M152 456 C190 490 250 498 310 484 L374 462"
            stroke="url(#mfa-silver)"
            strokeWidth="40"
            strokeLinecap="round"
          />
          <path
            d="M170 468 C208 492 258 496 308 484 L366 464"
            stroke="#FFFFFF"
            strokeOpacity="0.26"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Front forearm, crossing right to left */}
          <path
            d="M408 456 C372 492 320 502 260 492 L206 478"
            stroke="#0A1219"
            strokeWidth="54"
            strokeLinecap="round"
          />
          <path
            d="M408 456 C372 492 320 502 260 492 L206 478"
            stroke="url(#mfa-silver-vertical)"
            strokeWidth="42"
            strokeLinecap="round"
          />
          <path
            d="M390 466 C356 492 314 498 264 490 L214 478"
            stroke="#FFFFFF"
            strokeOpacity="0.34"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Elbow joints */}
          <g>
            <circle cx="150" cy="456" r="24" fill="#0A1219" />
            <circle
              cx="150"
              cy="456"
              r="18"
              fill="url(#mfa-silver)"
              stroke="#FFFFFF"
              strokeOpacity="0.2"
            />
            <circle
              cx="150"
              cy="456"
              r="9"
              fill="#071018"
              stroke="#20E6A0"
              strokeOpacity="0.5"
            />
            <circle
              cx="150"
              cy="456"
              r="3"
              fill="#20E6A0"
              filter="url(#mfa-glow)"
            />
          </g>
          <g>
            <circle cx="410" cy="456" r="24" fill="#0A1219" />
            <circle
              cx="410"
              cy="456"
              r="18"
              fill="url(#mfa-silver)"
              stroke="#FFFFFF"
              strokeOpacity="0.2"
            />
            <circle
              cx="410"
              cy="456"
              r="9"
              fill="#071018"
              stroke="#20E6A0"
              strokeOpacity="0.5"
            />
            <circle
              cx="410"
              cy="456"
              r="3"
              fill="#20E6A0"
              filter="url(#mfa-glow)"
            />
          </g>

          {/* Hands */}
          <g>
            <path
              d="M366 444 C384 438 404 446 408 460 C412 474 402 488 386 490 C372 492 360 482 362 468 Z"
              fill="url(#mfa-silver)"
              stroke="#71808D"
              strokeWidth="1.5"
            />
            <path
              d="M374 452 C386 448 398 452 402 460"
              stroke="#FFFFFF"
              strokeOpacity="0.35"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M372 464 C382 462 394 464 400 468 M374 472 C384 470 394 472 398 476"
              stroke="#5C6B78"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M360 452 C366 446 374 444 380 446"
              stroke="#20E6A0"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>
          <g>
            <path
              d="M194 466 C176 460 156 468 152 482 C148 496 158 510 174 512 C188 514 200 504 198 490 Z"
              fill="url(#mfa-silver)"
              stroke="#71808D"
              strokeWidth="1.5"
            />
            <path
              d="M186 474 C174 470 162 474 158 482"
              stroke="#FFFFFF"
              strokeOpacity="0.35"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M188 488 C178 486 166 488 160 492 M186 496 C176 494 166 496 162 500"
              stroke="#5C6B78"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M200 476 C194 470 186 468 180 470"
              stroke="#20E6A0"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>
        </g>

        {/* Head */}
        <path
          d="M204 54 C230 32 330 32 356 54 C380 72 390 104 386 140 C382 180 356 210 322 222 C304 229 256 229 238 222 C204 210 178 180 174 140 C170 104 180 72 204 54 Z"
          fill="url(#mfa-graphite)"
          stroke="#485764"
          strokeWidth="1.5"
        />
        <path
          d="M214 64 C238 46 322 46 346 64 C364 78 372 106 368 138 C364 170 344 194 318 204 C302 211 258 211 242 204 C216 194 196 170 192 138 C188 106 196 78 214 64 Z"
          fill="url(#mfa-silver)"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />

        {/* Helmet crest */}
        <path
          d="M244 44 C262 34 298 34 316 44 L308 64 C292 57 268 57 252 64 Z"
          fill="url(#mfa-graphite)"
          stroke="#3B4B58"
          strokeWidth="1.2"
        />
        <path
          d="M252 48 C268 42 292 42 308 48"
          stroke="#20E6A0"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Head highlight */}
        <path
          d="M218 72 C238 54 272 48 298 52"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M356 54 C380 72 390 104 386 140 C382 180 356 210 322 222"
          stroke="#20E6A0"
          strokeOpacity="0.2"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Visor */}
        <path
          d="M210 106 C244 92 316 92 350 106 L344 152 C316 164 244 164 216 152 Z"
          fill="#061018"
          stroke="#18323C"
          strokeWidth="2"
        />
        <path
          d="M216 110 C246 98 314 98 344 110 L339 148 C314 158 246 158 221 148 Z"
          fill="#03080C"
        />
        <path
          d="M226 124 C254 114 306 114 334 124 L330 138 C304 146 256 146 230 138 Z"
          fill="url(#mfa-visor)"
          filter="url(#mfa-glow)"
          className="visor-pulse"
        />
        <path
          d="M234 127 C258 120 302 120 326 127"
          stroke="#E6FFF7"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M218 142 L232 146 M342 142 L328 146"
          stroke="#20E6A0"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Cheek details */}
        <path
          d="M206 158 C212 172 224 182 240 187"
          stroke="#6F7E8C"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M354 158 C348 172 336 182 320 187"
          stroke="#6F7E8C"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M220 172 H238 M322 172 H340"
          stroke="#20E6A0"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
        />

        {/* Ear pods */}
        <g id="mfa-ear">
          <circle
            cx="174"
            cy="132"
            r="31"
            fill="#0A141C"
            stroke="#3B4B58"
            strokeWidth="2"
          />
          <circle
            cx="174"
            cy="132"
            r="23"
            fill="url(#mfa-silver)"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
          />
          <circle
            cx="174"
            cy="132"
            r="15"
            fill="#071018"
            stroke="#20E6A0"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <circle
            cx="174"
            cy="132"
            r="7"
            fill="url(#mfa-visor)"
            filter="url(#mfa-glow)"
          />
          <circle cx="171" cy="129" r="2.5" fill="#E6FFF7" />
          <path
            d="M152 120 C158 112 168 108 178 110"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
        <use href="#mfa-ear" transform="translate(560 0) scale(-1 1)" />
      </g>
    </svg>
  )
}
