/** Static educational pendulum schematic; independent of the simulation. */
export function LabDiagram() {
  return (
    <svg className="lab-diagram" viewBox="0 0 480 320" fill="none" aria-hidden="true">
      <defs>
        <pattern id="hero-science-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="var(--scene-grid)" strokeWidth="0.9" />
        </pattern>
        <radialGradient id="hero-bob-grad" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="var(--scene-highlight)" />
          <stop offset="45%" stopColor="var(--scene-warm)" />
          <stop offset="100%" stopColor="var(--scene-warmInk)" />
        </radialGradient>
        <radialGradient id="hero-glow" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="var(--scene-fill)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--scene-bg)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="320" fill="var(--scene-bg)" />
      <rect width="480" height="320" fill="url(#hero-science-grid)" />
      <rect width="480" height="320" fill="url(#hero-glow)" />

      {/* Concentric protractor reference arcs */}
      <circle cx="240" cy="58" r="196" stroke="var(--scene-guide)" strokeWidth="1" opacity="0.24" />
      <circle cx="240" cy="58" r="128" stroke="var(--scene-guide)" strokeWidth="1" strokeDasharray="3 5" opacity="0.25" />

      {/* Equilibrium and ceiling axes */}
      <path d="M116 58h248" stroke="var(--scene-guide)" strokeWidth="1.2" strokeDasharray="4 6" opacity="0.45" />
      <path d="M240 58v218" stroke="var(--scene-guide)" strokeWidth="1.5" strokeDasharray="5 6" opacity="0.6" />

      {/* Mounting beam with subtle hatch */}
      <rect x="164" y="48" width="152" height="10" rx="5" fill="var(--scene-edge)" />
      <circle cx="240" cy="58" r="7" fill="var(--surface)" stroke="var(--scene-edge)" strokeWidth="2.5" />
      <circle cx="240" cy="58" r="2.5" fill="var(--scene-edge)" />

      {/* Trajectory arc */}
      <path d="M137 228a200 200 0 0 0 206 0" stroke="var(--scene-teal)" strokeWidth="2" strokeDasharray="5 6" opacity="0.78" />
      <circle cx="137" cy="228" r="10" fill="var(--scene-fill)" stroke="var(--scene-teal)" strokeWidth="1.5" opacity="0.55" />

      {/* Angle sector fill & arc */}
      <path d="M240 58 L240 124 A66 66 0 0 0 274 114 Z" fill="var(--scene-warm)" opacity="0.16" />
      <path d="M240 124a66 66 0 0 0 34-10" stroke="var(--scene-warmInk)" strokeWidth="1.8" />

      {/* Rod */}
      <path d="M240 58 343 228" stroke="var(--scene-edge)" strokeWidth="3" strokeLinecap="round" />

      {/* Velocity tangent arrow */}
      <path d="M343 228l-38 22m8-12-9 13 15-1" stroke="var(--scene-teal)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />

      {/* Pendulum bob with soft shadow halo */}
      <circle cx="343" cy="233" r="28" fill="var(--scene-edge)" opacity="0.12" />
      <circle cx="343" cy="228" r="24" fill="url(#hero-bob-grad)" stroke="var(--scene-edge)" strokeWidth="2" />
      <circle cx="336" cy="220" r="6" fill="var(--surface)" opacity="0.45" />

      {/* Gravity vector mg */}
      <path d="M343 257v38m-5.5-8 5.5 8 5.5-8" stroke="var(--scene-warmInk)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Labels (unchanged text) */}
      <g fill="var(--scene-text)" fontFamily="Georgia, serif" fontStyle="italic" fontSize="19">
        <text x="256" y="143">θ</text>
        <text x="302" y="138">L</text>
        <text x="377" y="233">m</text>
        <text x="358" y="290">mg</text>
      </g>
      <g fill="var(--scene-text)" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="11.5" opacity="0.78">
        <text x="22" y="30">θ″ = −(g/L) sin θ</text>
        <text x="22" y="296">O</text>
        <text x="424" y="296">→ x</text>
      </g>
    </svg>
  );
}
