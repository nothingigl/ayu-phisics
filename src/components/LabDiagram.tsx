/** Static educational pendulum schematic; independent of the simulation. */
export function LabDiagram() {
  return <svg className="lab-diagram" viewBox="0 0 480 320" fill="none" aria-hidden="true">
    <defs><pattern id="hero-science-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="currentColor" strokeWidth=".5" opacity=".15" /></pattern></defs>
    <rect width="480" height="320" fill="url(#hero-science-grid)" />
    <circle cx="240" cy="83" r="182" stroke="currentColor" opacity=".12" />
    <path d="M130 57h220M240 57v205" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" opacity=".35" />
    <path d="M163 57h154" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M240 60 343 231" stroke="currentColor" strokeWidth="2.5" />
    <path d="M137 231a200 200 0 0 0 206 0" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
    <path d="M240 117a57 57 0 0 0 30-8" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="240" cy="60" r="5" fill="currentColor" />
    <circle cx="343" cy="231" r="24" fill="var(--accent)" />
    <circle cx="343" cy="231" r="7" fill="var(--soft)" />
    <path d="M343 262v30m-5-7 5 7 5-7" stroke="currentColor" strokeWidth="1.5" />
    <g fill="currentColor" fontFamily="Georgia, serif" fontSize="19"><text x="258" y="137">θ</text><text x="306" y="139">L</text><text x="375" y="236">m</text><text x="356" y="285">mg</text></g>
    <g fill="currentColor" fontFamily="monospace" fontSize="11" opacity=".75"><text x="24" y="32">θ″ = −(g/L) sin θ</text><text x="24" y="295">O</text><text x="429" y="295">→ x</text></g>
  </svg>;
}
