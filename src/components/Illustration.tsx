export function Illustration({
  id,
  hero = false,
}: {
  id: number;
  hero?: boolean;
}) {
  if (id === 22) {
    return (
      <svg className="illustration" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">
        <g stroke="var(--scene-edge)" strokeWidth="3.5" strokeLinecap="round">
          <path d="M70 26H290" strokeWidth="6" />
          <path d="M125 28V62M210 28V62" />
          <circle cx="210" cy="65" r="24" fill="var(--surface)" />
          <circle cx="210" cy="65" r="5" fill="var(--scene-edge)" />
          <circle cx="150" cy="124" r="24" fill="var(--surface)" />
          <circle cx="150" cy="124" r="5" fill="var(--scene-edge)" />
          <path d="M125 32V124a24 24 0 0 0 49 0V65a35 35 0 0 1 71 0V154" strokeWidth="2.5" stroke="var(--scene-teal)" />
          <path d="M150 148V163" strokeWidth="2.5" stroke="var(--scene-teal)" />
        </g>
        <rect x="122" y="162" width="56" height="26" rx="6" fill="var(--scene-body)" stroke="var(--scene-edge)" strokeWidth="2" />
        <rect x="221" y="148" width="48" height="34" rx="6" fill="var(--scene-warm)" stroke="var(--scene-edge)" strokeWidth="2" />
      </svg>
    );
  }

  if (id >= 19) {
    return (
      <svg className="illustration" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">
        <g stroke="var(--scene-teal)" strokeWidth="1.8" opacity="0.88">
          <path d="M46 100C46 12 314 12 314 100M46 100C46 188 314 188 314 100M46 100H314" />
          <path d="M72 100C72 34 288 34 288 100M72 100C72 166 288 166 288 100" opacity="0.45" />
          {[82, 150, 224, 282].map((x) => (
            <path key={x} d={`M${x} 96l6 4-6 4`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </g>
        <rect x="104" y="78" width="76" height="44" rx="6" fill="#a83d52" stroke="var(--scene-edge)" strokeWidth="2" />
        <rect x="180" y="78" width="76" height="44" rx="6" fill="#2a5d9e" stroke="var(--scene-edge)" strokeWidth="2" />
        <text x="142" y="107" textAnchor="middle" fill="#fff" fontFamily="ui-sans-serif, sans-serif" fontWeight="700" fontSize="20">N</text>
        <text x="218" y="107" textAnchor="middle" fill="#fff" fontFamily="ui-sans-serif, sans-serif" fontWeight="700" fontSize="20">S</text>
        {id >= 20 && (
          <g stroke="var(--scene-warmInk)" strokeWidth="2.8" opacity="0.92">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse key={i} cx={166 + i * 9} cy="100" rx="13" ry="60" />
            ))}
          </g>
        )}
      </svg>
    );
  }

  if (id >= 15) {
    return (
      <svg className="illustration" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">
        {id < 17 ? (
          <g stroke="var(--scene-edge)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M64 95V46H168M190 46H296V154H230M130 154H64V115" />
            <path d="M168 28V64" stroke="var(--scene-teal)" strokeWidth="4" />
            <path d="M190 36V56" stroke="var(--scene-teal)" strokeWidth="2.5" />
            <rect x="130" y="138" width="100" height="32" rx="6" fill="var(--scene-fill)" stroke="var(--scene-edge)" />
            <path d="M46 95h36M50 115h28" stroke="var(--scene-warmInk)" strokeWidth="3" />
            <circle cx="64" cy="46" r="4" fill="var(--scene-warm)" />
            <circle cx="296" cy="46" r="4" fill="var(--scene-warm)" />
            <circle cx="296" cy="154" r="4" fill="var(--scene-warm)" />
            <circle cx="64" cy="154" r="4" fill="var(--scene-warm)" />
          </g>
        ) : (
          <g strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 104H336" stroke="var(--scene-guide)" strokeDasharray="4 6" strokeWidth="1.6" />
            <path d="M180 24V176" stroke="var(--scene-guide)" strokeDasharray="3 5" strokeWidth="1.2" opacity="0.6" />
            <path d="M74 104V54m-7 9 7-9 7 9" stroke="var(--scene-warmInk)" strokeWidth="2.8" />
            <path d="M74 54H180L286 146M74 54L286 146" stroke="var(--scene-blue)" strokeWidth="2.2" />
            <circle cx="286" cy="146" r="4" fill="var(--scene-blue)" />
            <path
              d={id === 17 ? "M192 28Q152 104 192 178" : "M180 28Q214 104 180 178Q146 104 180 28"}
              fill={id === 18 ? "var(--scene-fill)" : "none"}
              fillOpacity="0.65"
              stroke="var(--scene-teal)"
              strokeWidth="3"
            />
          </g>
        )}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 200"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      aria-hidden="true"
      className={hero ? "hero-illustration" : "illustration"}
    >
      {id === 9 || hero ? (
        <>
          <rect x="108" y="30" width="144" height="8" rx="4" fill="var(--scene-edge)" />
          <path d="M180 38V158" stroke="var(--scene-guide)" strokeDasharray="5 5" strokeWidth="1.5" />
          <path d="M180 38L244 142" stroke="var(--scene-edge)" strokeWidth="2.8" />
          <path d="M180 38 L180 86 A48 48 0 0 0 206 79 Z" fill="var(--scene-warm)" opacity="0.18" />
          <path d="M180 86A48 48 0 0 0 206 79" stroke="var(--scene-warmInk)" strokeWidth="2" />
          <circle cx="180" cy="38" r="5" fill="var(--surface)" stroke="var(--scene-edge)" strokeWidth="2" />
          <circle cx="244" cy="145" r="20" fill="var(--scene-edge)" opacity="0.12" />
          <circle cx="244" cy="142" r="18" fill="var(--scene-warm)" stroke="var(--scene-edge)" strokeWidth="2" />
          <circle cx="238" cy="136" r="5" fill="var(--scene-highlight)" opacity="0.8" />
          <path d="M244 142Q292 114 297 72" stroke="var(--scene-teal)" strokeWidth="1.8" strokeDasharray="4 5" />
          <path d="M292 81L297 71L302 81" stroke="var(--scene-teal)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : id <= 2 || id === 5 || id === 7 ? (
        <>
          <path d="M24 148H336" stroke="var(--scene-edge)" strokeWidth="3" strokeLinecap="round" />
          <rect x="70" y="92" width="76" height="44" rx="8" fill="var(--scene-body)" stroke="var(--scene-edge)" strokeWidth="2" />
          <circle cx="86" cy="142" r="9" fill="var(--surface)" stroke="var(--scene-wheel)" strokeWidth="3" />
          <circle cx="130" cy="142" r="9" fill="var(--surface)" stroke="var(--scene-wheel)" strokeWidth="3" />
          <path d="M164 112H240M230 103L242 112L230 121" stroke="var(--scene-warmInk)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          {id === 7 && (
            <rect x="252" y="100" width="58" height="44" rx="8" fill="var(--scene-warm)" stroke="var(--scene-edge)" strokeWidth="2" />
          )}
        </>
      ) : id === 3 || id === 4 ? (
        <>
          <path d="M24 166H336" stroke="var(--scene-edge)" strokeWidth="3" strokeLinecap="round" />
          <path
            d={id === 3 ? "M180 34V162" : "M56 164Q158 -16 300 164"}
            stroke="var(--scene-teal)"
            strokeWidth="2.4"
            strokeDasharray="6 6"
          />
          {id === 4 && (
            <circle cx="158" cy="74" r="22" fill="var(--scene-warm)" opacity="0.16" />
          )}
          <circle
            cx={id === 3 ? 180 : 158}
            cy={id === 3 ? 62 : 74}
            r="15"
            fill="var(--scene-warm)"
            stroke="var(--scene-edge)"
            strokeWidth="2"
          />
          <circle
            cx={id === 3 ? 175 : 153}
            cy={id === 3 ? 57 : 69}
            r="4"
            fill="var(--scene-highlight)"
            opacity="0.85"
          />
          <path
            d={id === 3 ? "M204 88V132M197 122L204 134L211 122" : "M188 102V138M181 128L188 140L195 128"}
            stroke="var(--scene-warmInk)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : id === 6 ? (
        <>
          <path d="M48 156H312L74 56Z" fill="var(--scene-fill)" stroke="var(--scene-edge)" strokeWidth="2.2" strokeLinejoin="round" />
          <rect
            x="154"
            y="64"
            width="46"
            height="34"
            rx="5"
            transform="rotate(23 154 64)"
            fill="var(--scene-warm)"
            stroke="var(--scene-edge)"
            strokeWidth="2"
          />
          <path d="M174 102V146M167 136L174 148L181 136" stroke="var(--scene-teal)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : id === 8 ? (
        <>
          <path d="M44 46Q180 258 316 46" stroke="var(--scene-edge)" strokeWidth="5" strokeLinecap="round" />
          <path d="M44 46Q180 258 316 46" stroke="var(--scene-teal)" strokeWidth="1.5" strokeDasharray="5 6" opacity="0.5" />
          <circle cx="92" cy="108" r="15" fill="var(--scene-warm)" stroke="var(--scene-edge)" strokeWidth="2" />
          <circle cx="87" cy="103" r="4" fill="var(--scene-highlight)" opacity="0.8" />
          <path d="M220 46H246M220 60H268M220 74H286" stroke="var(--scene-teal)" strokeWidth="4.5" strokeLinecap="round" />
        </>
      ) : id === 10 ? (
        <>
          <path d="M54 44V156" stroke="var(--scene-edge)" strokeWidth="4.5" strokeLinecap="round" />
          <path
            d="M54 112H76L84 94L100 130L116 94L132 130L148 94L164 130L174 112H194"
            stroke="var(--scene-teal)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="194" y="86" width="58" height="52" rx="8" fill="var(--scene-warm)" stroke="var(--scene-edge)" strokeWidth="2" />
          <path d="M36 148H324" stroke="var(--scene-edge)" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : id === 11 ? (
        <>
          <path
            d="M0 48H75Q148 48 152 78H208Q212 48 285 48H360V152H285Q212 152 208 122H152Q148 152 75 152H0Z"
            fill="var(--scene-fill)"
            stroke="var(--scene-edge)"
            strokeWidth="2.2"
          />
          {[78, 100, 122].map((y) => (
            <path
              key={y}
              d={`M0 ${y}Q130 ${y} 160 ${100 + (y - 100) * 0.4}H200Q230 ${y} 360 ${y}`}
              stroke="var(--scene-flow)"
              strokeWidth="2"
              strokeDasharray="6 7"
            />
          ))}
        </>
      ) : id === 12 ? (
        <>
          <path d="M78 76H182V162H78Z" fill="var(--scene-fill)" />
          <path d="M75 40V164H185V40" stroke="var(--scene-edge)" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M185 110Q258 106 292 168" stroke="var(--scene-teal)" strokeWidth="4" strokeLinecap="round" />
          <path d="M78 76H182" stroke="var(--scene-teal)" strokeWidth="2.5" />
        </>
      ) : (
        <>
          {[42, 68, 100, 132, 158].map((y) => (
            <path
              key={y}
              d={`M0 ${y}C90 ${y} 95 ${y < 100 ? y - 30 : y + 30} 180 ${y < 100 ? y - 30 : y + 30}S270 ${y} 360 ${y}`}
              stroke="var(--scene-flow)"
              strokeWidth="1.8"
              opacity="0.82"
            />
          ))}
          {id === 13 ? (
            <path
              d="M126 100C126 42 186 38 252 100C186 162 126 158 126 100Z"
              fill="var(--scene-warm)"
              stroke="var(--scene-edge)"
              strokeWidth="2"
            />
          ) : (
            <path
              d="M106 103C112 52 190 68 282 106C212 108 142 118 106 103Z"
              fill="var(--scene-warm)"
              stroke="var(--scene-edge)"
              strokeWidth="2"
            />
          )}
        </>
      )}
    </svg>
  );
}
