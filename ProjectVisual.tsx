import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
  title: string;
}

export function ProjectVisual({ type, title }: ProjectVisualProps) {
  if (type === 'voice') {
    return (
      <div
        className="relative w-full aspect-[4/3] overflow-hidden bg-[#080E1E] border-b border-slate-800/70 flex items-center justify-center"
        role="img"
        aria-label={`${title} architectural illustration`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.18),transparent_68%)]" />
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="voiceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <g stroke="rgba(148,163,184,0.08)" strokeWidth="1">
            <line x1="0" y1="75" x2="400" y2="75" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="225" x2="400" y2="225" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          {/* Concentric acoustic rings */}
          <circle cx="200" cy="150" r="92" fill="none" stroke="rgba(59,130,246,0.16)" strokeWidth="1" />
          <circle cx="200" cy="150" r="64" fill="none" stroke="rgba(139,92,246,0.22)" strokeWidth="1" />
          {/* Harmonic speech bars */}
          {[
            { x: 96, h: 28 },
            { x: 112, h: 52 },
            { x: 128, h: 38 },
            { x: 144, h: 78 },
            { x: 160, h: 108 },
            { x: 176, h: 66 },
            { x: 192, h: 128 },
            { x: 208, h: 92 },
            { x: 224, h: 116 },
            { x: 240, h: 58 },
            { x: 256, h: 82 },
            { x: 272, h: 42 },
            { x: 288, h: 56 },
            { x: 304, h: 24 },
          ].map((bar) => (
            <rect
              key={bar.x}
              x={bar.x - 3}
              y={150 - bar.h / 2}
              width="6"
              height={bar.h}
              rx="3"
              fill="url(#voiceGrad)"
            />
          ))}
        </svg>
      </div>
    );
  }

  if (type === 'vision') {
    return (
      <div
        className="relative w-full aspect-[4/3] overflow-hidden bg-[#080E1E] border-b border-slate-800/70 flex items-center justify-center"
        role="img"
        aria-label={`${title} architectural illustration`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(124,58,237,0.18),transparent_68%)]" />
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="visionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <g stroke="rgba(148,163,184,0.08)" strokeWidth="1">
            <line x1="40" y1="60" x2="360" y2="60" />
            <line x1="40" y1="150" x2="360" y2="150" />
            <line x1="40" y1="240" x2="360" y2="240" />
            <line x1="120" y1="30" x2="120" y2="270" />
            <line x1="200" y1="30" x2="200" y2="270" />
            <line x1="280" y1="30" x2="280" y2="270" />
          </g>
          {/* Camera optical frame & bounding geometry */}
          <rect
            x="92"
            y="68"
            width="216"
            height="164"
            rx="10"
            fill="rgba(15,23,42,0.5)"
            stroke="rgba(59,130,246,0.35)"
            strokeWidth="1.25"
          />
          {/* Corner calibration reticles */}
          <path d="M110 100 L110 86 L124 86" fill="none" stroke="#60A5FA" strokeWidth="2" />
          <path d="M290 100 L290 86 L276 86" fill="none" stroke="#60A5FA" strokeWidth="2" />
          <path d="M110 200 L110 214 L124 214" fill="none" stroke="#A78BFA" strokeWidth="2" />
          <path d="M290 200 L290 214 L276 214" fill="none" stroke="#A78BFA" strokeWidth="2" />
          {/* Dual detection bounding zones */}
          <rect
            x="130"
            y="108"
            width="58"
            height="84"
            rx="4"
            fill="rgba(59,130,246,0.1)"
            stroke="url(#visionGrad)"
            strokeWidth="1.5"
          />
          <rect
            x="212"
            y="114"
            width="58"
            height="78"
            rx="4"
            fill="rgba(139,92,246,0.1)"
            stroke="url(#visionGrad)"
            strokeWidth="1.5"
          />
          <circle cx="159" cy="134" r="10" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
          <circle cx="241" cy="138" r="10" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden bg-[#080E1E] border-b border-slate-800/70 flex items-center justify-center"
      role="img"
      aria-label={`${title} architectural illustration`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_45%_50%,rgba(59,130,246,0.18),transparent_65%)]" />
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        {/* Neural network connections */}
        <g stroke="rgba(96,165,250,0.28)" strokeWidth="1.2">
          {[90, 150, 210].map((y1) =>
            [75, 125, 175, 225].map((y2) => (
              <line key={`l1-${y1}-${y2}`} x1="95" y1={y1} x2="195" y2={y2} />
            ))
          )}
          {[75, 125, 175, 225].map((y1) =>
            [110, 190].map((y2) => (
              <line key={`l2-${y1}-${y2}`} x1="195" y1={y1} x2="305" y2={y2} />
            ))
          )}
        </g>
        {/* Input layer nodes */}
        {[90, 150, 210].map((y) => (
          <circle
            key={`in-${y}`}
            cx="95"
            cy={y}
            r="9"
            fill="#0B1328"
            stroke="#60A5FA"
            strokeWidth="2"
          />
        ))}
        {/* Hidden CNN layer nodes */}
        {[75, 125, 175, 225].map((y) => (
          <circle
            key={`hid-${y}`}
            cx="195"
            cy={y}
            r="10"
            fill="#0B1328"
            stroke="url(#neuralGrad)"
            strokeWidth="2"
          />
        ))}
        {/* Output classification nodes */}
        {[110, 190].map((y) => (
          <circle
            key={`out-${y}`}
            cx="305"
            cy={y}
            r="11"
            fill="#0B1328"
            stroke="#A78BFA"
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  );
}
