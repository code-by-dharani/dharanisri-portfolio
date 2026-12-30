import type { ProjectVisualKey } from '../data/projects';

interface ProjectArtworkProps {
  visualKey: ProjectVisualKey;
  title: string;
}

/**
 * Clean abstract technical schematics tailored to each project domain.
 * Intentionally avoids misleading fake UI screenshots or stock photography.
 */
export function ProjectArtwork({ visualKey, title }: ProjectArtworkProps) {
  return (
    <div
      role="img"
      aria-label={`Conceptual technical diagram for ${title}`}
      className="relative h-48 w-full overflow-hidden bg-[#0a0f1f] flex items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.22),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(56,189,248,0.16),transparent_60%)]"
      />
      <svg
        viewBox="0 0 360 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${visualKey}`} x1="0" y1="0" x2="360" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <pattern id={`grid-${visualKey}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="190" fill={`url(#grid-${visualKey})`} />

        {visualKey === 'dolito-web' && (
          <g>
            {/* QR Grid */}
            <rect x="44" y="54" width="66" height="66" rx="10" stroke="#8b5cf6" strokeWidth="1.5" fill="rgba(139,92,246,0.08)" />
            <rect x="56" y="66" width="18" height="18" rx="3" stroke="#38bdf8" strokeWidth="1.5" />
            <rect x="80" y="66" width="18" height="18" rx="3" stroke="#a78bfa" strokeWidth="1.5" />
            <rect x="56" y="90" width="18" height="18" rx="3" stroke="#a78bfa" strokeWidth="1.5" />
            <rect x="80" y="90" width="8" height="8" rx="1.5" fill="#38bdf8" />
            <rect x="91" y="100" width="7" height="8" rx="1.5" fill="#a78bfa" />
            {/* Sync arrow */}
            <path d="M122 87 H156" stroke={`url(#grad-${visualKey})`} strokeWidth="2" strokeDasharray="4 4" />
            {/* Order flow blocks */}
            <rect x="166" y="42" width="146" height="28" rx="7" fill="rgba(15,23,42,0.85)" stroke="#334155" />
            <rect x="178" y="52" width="54" height="8" rx="4" fill="#a78bfa" fillOpacity="0.85" />
            <rect x="270" y="52" width="30" height="8" rx="4" fill="#38bdf8" fillOpacity="0.7" />
            <rect x="166" y="80" width="146" height="28" rx="7" fill="rgba(15,23,42,0.85)" stroke="#334155" />
            <rect x="178" y="90" width="68" height="8" rx="4" fill="#38bdf8" fillOpacity="0.7" />
            <rect x="270" y="90" width="30" height="8" rx="4" fill="#a78bfa" fillOpacity="0.8" />
            <rect x="166" y="118" width="146" height="28" rx="7" fill="rgba(15,23,42,0.85)" stroke="#334155" />
            <rect x="178" y="128" width="46" height="8" rx="4" fill="#94a3b8" fillOpacity="0.6" />
            <rect x="270" y="128" width="30" height="8" rx="4" fill="#38bdf8" fillOpacity="0.55" />
            <text x="44" y="148" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">QR → Firestore → Kitchen</text>
          </g>
        )}

        {visualKey === 'air-sketch' && (
          <g>
            <path
              d="M58 128 C98 46, 152 146, 202 68 C236 20, 272 126, 304 62"
              stroke={`url(#grad-${visualKey})`}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M58 128 C98 46, 152 146, 202 68 C236 20, 272 126, 304 62"
              stroke="#8b5cf6"
              strokeOpacity="0.25"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <circle cx="94" cy="84" r="4" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="202" cy="68" r="5" fill="#f8fafc" stroke="#a78bfa" strokeWidth="2" />
            <circle cx="304" cy="62" r="6" fill="#38bdf8" fillOpacity="0.9" />
            <circle cx="304" cy="62" r="14" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x="44" y="160" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">MediaPipe Landmarks → Watercolor</text>
          </g>
        )}

        {visualKey === 'code-visualizer' && (
          <g>
            <rect x="34" y="34" width="166" height="110" rx="10" fill="rgba(15,23,42,0.88)" stroke="#334155" />
            <rect x="44" y="64" width="146" height="16" rx="3" fill="rgba(139,92,246,0.22)" />
            <rect x="48" y="48" width="66" height="6" rx="3" fill="#64748b" />
            <rect x="48" y="69" width="96" height="6" rx="3" fill="#c4b5fd" />
            <rect x="58" y="88" width="84" height="6" rx="3" fill="#38bdf8" fillOpacity="0.85" />
            <rect x="58" y="104" width="108" height="6" rx="3" fill="#64748b" />
            <rect x="48" y="120" width="54" height="6" rx="3" fill="#64748b" />
            {/* Stack panel */}
            <rect x="218" y="34" width="108" height="48" rx="8" fill="rgba(15,23,42,0.88)" stroke="#4c1d95" />
            <text x="230" y="54" fill="#c4b5fd" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CALL STACK</text>
            <rect x="230" y="62" width="76" height="8" rx="3" fill="#8b5cf6" fillOpacity="0.6" />
            <rect x="218" y="94" width="108" height="50" rx="8" fill="rgba(15,23,42,0.88)" stroke="#0c4a6e" />
            <text x="230" y="114" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">MEMORY</text>
            <rect x="230" y="122" width="56" height="8" rx="3" fill="#38bdf8" fillOpacity="0.6" />
            {/* Timeline bar */}
            <line x1="34" y1="164" x2="326" y2="164" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <line x1="34" y1="164" x2="188" y2="164" stroke={`url(#grad-${visualKey})`} strokeWidth="3" strokeLinecap="round" />
            <circle cx="188" cy="164" r="6" fill="#f8fafc" stroke="#8b5cf6" strokeWidth="2" />
          </g>
        )}

        {visualKey === 'emergency-alarm' && (
          <g>
            <circle cx="180" cy="88" r="56" stroke="#8b5cf6" strokeOpacity="0.22" strokeWidth="1.5" />
            <circle cx="180" cy="88" r="38" stroke="#38bdf8" strokeOpacity="0.38" strokeWidth="1.5" />
            <path d="M180 56 L212 112 H148 Z" fill="rgba(139,92,246,0.16)" stroke={`url(#grad-${visualKey})`} strokeWidth="2" strokeLinejoin="round" />
            <rect x="178" y="74" width="4" height="20" rx="2" fill="#f8fafc" />
            <circle cx="180" cy="102" r="2.5" fill="#f8fafc" />
            <rect x="38" y="54" width="66" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="#334155" />
            <text x="50" y="68" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">SENSORS</text>
            <rect x="256" y="54" width="66" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="#334155" />
            <text x="270" y="68" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">ALARMS</text>
            <rect x="38" y="108" width="66" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="#334155" />
            <text x="52" y="122" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">TEAMS</text>
            <rect x="256" y="108" width="66" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="#334155" />
            <text x="266" y="122" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">REPORTS</text>
            <text x="112" y="164" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">Flask · MySQL Architecture</text>
          </g>
        )}

        {visualKey === 'write-see' && (
          <g>
            <rect x="42" y="48" width="128" height="84" rx="10" fill="rgba(15,23,42,0.85)" stroke="#4c1d95" strokeDasharray="4 3" />
            <path d="M68 106 L82 70 L94 94 L106 70 L118 106" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="136" cy="96" r="10" stroke="#38bdf8" strokeWidth="2.5" />
            <path d="M178 90 H214" stroke={`url(#grad-${visualKey})`} strokeWidth="2" markerEnd="none" />
            <polygon points="212,85 222,90 212,95" fill="#38bdf8" />
            <rect x="228" y="48" width="90" height="84" rx="10" fill="rgba(15,23,42,0.88)" stroke="#0c4a6e" />
            <text x="249" y="88" fill="#f8fafc" fontSize="16" fontFamily="Outfit, sans-serif" fontWeight="600">OCR</text>
            <text x="244" y="108" fill="#7dd3fc" fontSize="9" fontFamily="JetBrains Mono, monospace">Tesseract</text>
            <text x="86" y="160" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">Air Writing → Word Recognition</text>
          </g>
        )}

        {visualKey === 'lightning-hand' && (
          <g>
            <path
              d="M72 132 L126 92 L114 78 L184 44 L168 88 L216 74 L196 112 L288 58"
              stroke="#38bdf8"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M72 132 L126 92 L114 78 L184 44 L168 88 L216 74 L196 112 L288 58"
              stroke="#8b5cf6"
              strokeOpacity="0.35"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M184 44 L228 32" stroke="#a78bfa" strokeWidth="1.5" />
            <path d="M168 88 L138 128" stroke="#38bdf8" strokeWidth="1.5" />
            <circle cx="184" cy="44" r="4" fill="#f8fafc" />
            <circle cx="216" cy="74" r="3.5" fill="#f8fafc" />
            <circle cx="288" cy="58" r="4" fill="#38bdf8" />
            <text x="72" y="162" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">Blue · Violet · White-hot Modes</text>
          </g>
        )}

        {visualKey === 'dolito-offline' && (
          <g>
            <rect x="128" y="24" width="104" height="142" rx="16" fill="rgba(15,23,42,0.92)" stroke={`url(#grad-${visualKey})`} strokeWidth="2" />
            <rect x="142" y="42" width="76" height="18" rx="4" fill="rgba(139,92,246,0.2)" />
            <rect x="142" y="68" width="50" height="8" rx="3" fill="#cbd5e1" fillOpacity="0.8" />
            <rect x="200" y="68" width="18" height="8" rx="3" fill="#38bdf8" />
            <rect x="142" y="84" width="44" height="8" rx="3" fill="#94a3b8" fillOpacity="0.7" />
            <rect x="200" y="84" width="18" height="8" rx="3" fill="#a78bfa" />
            <rect x="142" y="100" width="52" height="8" rx="3" fill="#cbd5e1" fillOpacity="0.75" />
            <rect x="200" y="100" width="18" height="8" rx="3" fill="#38bdf8" />
            <line x1="142" y1="120" x2="218" y2="120" stroke="#334155" />
            <rect x="142" y="130" width="76" height="20" rx="5" fill="#7c3aed" fillOpacity="0.85" />
            <text x="156" y="143" fill="#f8fafc" fontSize="9" fontFamily="JetBrains Mono, monospace">OFFLINE</text>
            <text x="40" y="96" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Java 17</text>
            <text x="248" y="96" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CI APK</text>
          </g>
        )}

        {visualKey === 'hand-garden' && (
          <g>
            <path d="M180 156 C180 116, 168 100, 148 74" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
            <path d="M180 156 C180 110, 196 96, 218 68" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
            <path d="M180 156 V66" stroke={`url(#grad-${visualKey})`} strokeWidth="2.5" strokeLinecap="round" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="180"
                cy="52"
                rx="7"
                ry="16"
                transform={`rotate(${deg} 180 66)`}
                fill="rgba(167,139,250,0.45)"
                stroke="#c4b5fd"
                strokeWidth="1"
              />
            ))}
            <circle cx="180" cy="66" r="6" fill="#f8fafc" />
            <circle cx="148" cy="74" r="10" fill="rgba(56,189,248,0.28)" stroke="#7dd3fc" strokeWidth="1.2" />
            <circle cx="218" cy="68" r="10" fill="rgba(139,92,246,0.32)" stroke="#c4b5fd" strokeWidth="1.2" />
            <text x="90" y="176" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">Finger Count → Canvas Flora</text>
          </g>
        )}

        {visualKey === 'expressions-python' && (
          <g>
            <rect x="64" y="42" width="232" height="104" rx="10" fill="rgba(15,23,42,0.88)" stroke="#334155" />
            <text x="86" y="72" fill="#a78bfa" fontSize="12" fontFamily="JetBrains Mono, monospace">for item in data:</text>
            <text x="106" y="96" fill="#7dd3fc" fontSize="12" fontFamily="JetBrains Mono, monospace">result.append(item)</text>
            <text x="86" y="120" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">basic · lists · loops.ipynb</text>
            <text x="96" y="168" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">Python Learning Repository</text>
          </g>
        )}

        {visualKey === 'drone-swarm' && (
          <g>
            <line x1="180" y1="54" x2="96" y2="118" stroke="#8b5cf6" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="180" y1="54" x2="264" y2="118" stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="96" y1="118" x2="264" y2="118" stroke="#64748b" strokeOpacity="0.6" strokeWidth="1.5" />
            <circle cx="180" cy="54" r="22" fill="rgba(139,92,246,0.22)" stroke="#a78bfa" strokeWidth="2" />
            <text x="163" y="58" fill="#f8fafc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">LEADER</text>
            <circle cx="96" cy="118" r="18" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="85" y="121" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">N2</text>
            <circle cx="264" cy="118" r="18" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="253" y="121" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">N3</text>
            <text x="72" y="164" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">Raft Consensus · Next: ROS 2 DDS</text>
          </g>
        )}

        {visualKey === 'fake-news' && (
          <g>
            <rect x="44" y="48" width="94" height="90" rx="9" fill="rgba(15,23,42,0.88)" stroke="#334155" />
            <rect x="58" y="64" width="66" height="6" rx="3" fill="#94a3b8" fillOpacity="0.7" />
            <rect x="58" y="78" width="52" height="6" rx="3" fill="#64748b" />
            <rect x="58" y="92" width="62" height="6" rx="3" fill="#64748b" />
            <rect x="58" y="106" width="44" height="6" rx="3" fill="#a78bfa" fillOpacity="0.7" />
            <path d="M148 93 H184" stroke={`url(#grad-${visualKey})`} strokeWidth="2" strokeDasharray="4 3" />
            <rect x="192" y="62" width="124" height="62" rx="9" fill="rgba(15,23,42,0.88)" stroke="#4c1d95" />
            <text x="212" y="88" fill="#c4b5fd" fontSize="11" fontFamily="JetBrains Mono, monospace">NLP Pipeline</text>
            <text x="212" y="108" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">In Development</text>
            <text x="78" y="164" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">Python · Pandas · Scikit-learn</text>
          </g>
        )}
      </svg>
    </div>
  );
}
