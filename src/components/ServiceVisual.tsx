import type { ServiceId } from '@/lib/pages';

interface ServiceVisualProps {
  id: ServiceId | string;
  className?: string;
}

/**
 * Lightweight, bespoke industrial AI SVG diagrams (zero external assets, instant paint).
 * Used in Hero telemetry, Service cards, and dedicated Service subpages.
 */
export const ServiceVisual = ({ id, className = 'h-32 w-full' }: ServiceVisualProps) => {
  switch (id) {
    case 'predictive':
      return (
        <svg viewBox="0 0 360 128" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="pred-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="72%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="pred-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Grid lines */}
          <path d="M16 32H344M16 64H344M16 96H344" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="3 4" />
          {/* Threshold */}
          <line x1="16" y1="42" x2="344" y2="42" stroke="#f59e0b" strokeOpacity="0.65" strokeDasharray="5 4" strokeWidth="1.2" />
          <text x="20" y="37" fill="#f59e0b" fontSize="8.5" fontFamily="JetBrains Mono, monospace" opacity="0.9">
            THRESHOLD · 4.2 mm/s
          </text>
          {/* Area under waveform */}
          <path
            d="M16 86 L46 82 L72 88 L98 76 L124 84 L152 74 L178 80 L204 66 L228 73 L252 54 L272 28 L292 60 L316 44 L344 50 L344 114 L16 114 Z"
            fill="url(#pred-area)"
          />
          {/* Vibration signal */}
          <path
            d="M16 86 L46 82 L72 88 L98 76 L124 84 L152 74 L178 80 L204 66 L228 73 L252 54 L272 28 L292 60 L316 44 L344 50"
            stroke="url(#pred-grad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Anomaly callout */}
          <circle cx="272" cy="28" r="11" fill="#f59e0b" fillOpacity="0.18" className="animate-pulse-signal" />
          <circle cx="272" cy="28" r="4.5" fill="#f59e0b" />
          <rect x="284" y="14" width="60" height="18" rx="4" fill="#0f172a" fillOpacity="0.88" stroke="#f59e0b" strokeOpacity="0.7" />
          <text x="291" y="26" fill="#fcd34d" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            +72h WARN
          </text>
        </svg>
      );

    case 'vision':
      return (
        <svg viewBox="0 0 360 128" fill="none" className={className} aria-hidden="true">
          {/* Conveyor / part outline */}
          <rect x="34" y="20" width="292" height="88" rx="10" stroke="currentColor" strokeOpacity="0.16" fill="currentColor" fillOpacity="0.03" />
          {/* Industrial part geometry */}
          <rect x="76" y="34" width="208" height="60" rx="8" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" fill="#0284c7" fillOpacity="0.08" />
          <circle cx="112" cy="64" r="14" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="180" cy="64" r="18" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="248" cy="64" r="14" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
          {/* Defect bounding box */}
          <rect x="218" y="42" width="52" height="44" rx="4" stroke="#f43f5e" strokeWidth="1.8" strokeDasharray="4 2" fill="#f43f5e" fillOpacity="0.12" />
          <path d="M239 58 L249 69 M249 58 L239 69" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" />
          {/* Label */}
          <rect x="216" y="24" width="88" height="16" rx="3" fill="#0f172a" fillOpacity="0.9" stroke="#f43f5e" strokeOpacity="0.7" />
          <text x="222" y="35" fill="#fda4af" fontSize="8" fontFamily="JetBrains Mono, monospace">
            MICRO-CRACK 99.6%
          </text>
          {/* Corner viewfinder brackets */}
          <path d="M46 34V26H54 M314 34V26H306 M46 94V102H54 M314 94V102H306" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
          {/* Animated laser scanline */}
          <line x1="44" y1="22" x2="316" y2="22" stroke="#22d3ee" strokeWidth="1.8" strokeOpacity="0.8" className="animate-scan-line" />
        </svg>
      );

    case 'digital':
      return (
        <svg viewBox="0 0 360 128" fill="none" className={className} aria-hidden="true">
          {/* Isometric / pipeline nodes */}
          <path
            d="M58 64 H134 C150 64 150 38 172 38 H228 M134 64 C150 64 150 90 172 90 H228 M228 38 C248 38 248 64 268 64 H302 M228 90 C248 90 248 64 268 64"
            stroke="#3b82f6"
            strokeOpacity="0.35"
            strokeWidth="2.5"
          />
          <path
            d="M58 64 H134 C150 64 150 38 172 38 H228 C248 38 248 64 268 64 H302"
            stroke="#22d3ee"
            strokeWidth="2.2"
            strokeDasharray="8 10"
            className="animate-dash-flow"
          />
          {/* Nodes */}
          {[
            { x: 46, y: 64, label: 'PLC', color: '#3b82f6' },
            { x: 188, y: 38, label: 'SIM A', color: '#06b6d4' },
            { x: 188, y: 90, label: 'SIM B', color: '#6366f1' },
            { x: 306, y: 64, label: 'OEE +14%', color: '#10b981' },
          ].map((n) => (
            <g key={n.label}>
              <rect x={n.x - 28} y={n.y - 14} width="56" height="28" rx="7" fill="#0f172a" fillOpacity="0.88" stroke={n.color} strokeWidth="1.5" />
              <text x={n.x} y={n.y + 3} textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'bots':
      return (
        <svg viewBox="0 0 360 128" fill="none" className={className} aria-hidden="true">
          {/* Knowledge base nodes -> Agent -> Response */}
          <rect x="24" y="24" width="76" height="24" rx="6" fill="currentColor" fillOpacity="0.06" stroke="#3b82f6" strokeOpacity="0.45" />
          <text x="62" y="39" textAnchor="middle" fill="currentColor" opacity="0.8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ERP / DOCS</text>
          <rect x="24" y="56" width="76" height="24" rx="6" fill="currentColor" fillOpacity="0.06" stroke="#06b6d4" strokeOpacity="0.45" />
          <text x="62" y="71" textAnchor="middle" fill="currentColor" opacity="0.8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MANUALS</text>
          <rect x="24" y="88" width="76" height="24" rx="6" fill="currentColor" fillOpacity="0.06" stroke="#6366f1" strokeOpacity="0.45" />
          <text x="62" y="103" textAnchor="middle" fill="currentColor" opacity="0.8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">CRM / WEB</text>

          <path d="M100 36 L154 64 M100 68 L154 64 M100 100 L154 64 M206 64 L248 64" stroke="#22d3ee" strokeWidth="1.6" strokeDasharray="4 4" className="animate-dash-flow" />

          {/* Agent core */}
          <circle cx="180" cy="64" r="24" fill="#3b82f6" fillOpacity="0.16" stroke="#3b82f6" strokeWidth="1.8" />
          <text x="180" y="67" textAnchor="middle" fill="#60a5fa" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">AI AGENT</text>

          {/* Chat response bubbles */}
          <rect x="248" y="34" width="88" height="24" rx="8" fill="#0f172a" fillOpacity="0.85" stroke="#06b6d4" strokeOpacity="0.6" />
          <line x1="258" y1="44" x2="322" y2="44" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="258" y1="51" x2="302" y2="51" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

          <rect x="248" y="68" width="88" height="28" rx="8" fill="#0f172a" fillOpacity="0.85" stroke="#10b981" strokeOpacity="0.6" />
          <text x="258" y="85" fill="#34d399" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ACTION · 0.4s</text>
        </svg>
      );

    case 'analytics':
      return (
        <svg viewBox="0 0 360 128" fill="none" className={className} aria-hidden="true">
          <path d="M24 102 H336" stroke="currentColor" strokeOpacity="0.18" />
          {/* Historical bars */}
          {[
            { x: 34, h: 36 },
            { x: 64, h: 48 },
            { x: 94, h: 42 },
            { x: 124, h: 62 },
            { x: 154, h: 56 },
            { x: 184, h: 70 },
          ].map((b) => (
            <rect key={b.x} x={b.x} y={102 - b.h} width="18" height={b.h} rx="4" fill="#3b82f6" fillOpacity="0.32" stroke="#3b82f6" strokeOpacity="0.55" />
          ))}
          {/* Forecast confidence band */}
          <path d="M202 36 L248 26 L294 20 L334 14 L334 52 L294 56 L248 60 L202 58 Z" fill="#06b6d4" fillOpacity="0.15" />
          <path d="M202 47 L248 42 L294 37 L334 31" stroke="#22d3ee" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
          <circle cx="334" cy="31" r="4.5" fill="#22d3ee" className="animate-pulse-signal" />
          <line x1="206" y1="16" x2="206" y2="106" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" />
          <text x="214" y="24" fill="#22d3ee" fontSize="8.5" fontFamily="JetBrains Mono, monospace">FORECAST · ML</text>
        </svg>
      );

    default:
      // optimization / AI energy optimization (tariff load shifting + MPC)
      return (
        <svg viewBox="0 0 360 128" fill="none" className={className} aria-hidden="true">
          {/* Tariff zones: off-peak (P6) vs peak (P1) */}
          <rect x="20" y="20" width="110" height="84" rx="6" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeOpacity="0.3" strokeDasharray="3 3" />
          <text x="28" y="34" fill="#34d399" fontSize="8" fontFamily="JetBrains Mono, monospace">P6 · VALL</text>
          <rect x="142" y="20" width="114" height="84" rx="6" fill="#f59e0b" fillOpacity="0.09" stroke="#f59e0b" strokeOpacity="0.3" strokeDasharray="3 3" />
          <text x="150" y="34" fill="#fbbf24" fontSize="8" fontFamily="JetBrains Mono, monospace">P1 · PUNTA</text>
          <rect x="268" y="20" width="72" height="84" rx="6" fill="#3b82f6" fillOpacity="0.08" stroke="#3b82f6" strokeOpacity="0.25" strokeDasharray="3 3" />
          <text x="276" y="34" fill="#60a5fa" fontSize="8" fontFamily="JetBrains Mono, monospace">P3 · PLA</text>

          {/* Baseline unoptimized curve (peaks during P1) */}
          <path
            d="M24 90 Q80 86 132 76 T204 38 T268 74 T336 82"
            stroke="#94a3b8"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />

          {/* MPC optimized consumption curve (pre-heats/cools in P6, drops during P1) */}
          <path
            d="M24 88 Q68 44 126 52 Q160 88 206 86 Q254 84 294 72 L336 74"
            stroke="#10b981"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="80" cy="52" r="4.5" fill="#10b981" className="animate-pulse-signal" />
          <circle cx="204" cy="86" r="4.5" fill="#22d3ee" />

          {/* Status badge */}
          <rect x="242" y="8" width="98" height="18" rx="4" fill="#0f172a" fillOpacity="0.92" stroke="#10b981" strokeOpacity="0.7" />
          <text x="291" y="20" textAnchor="middle" fill="#6ee7b7" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
            MPC · 15m OPT
          </text>
        </svg>
      );
  }
};
