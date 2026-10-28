export function Illustration({
  id,
  hero = false,
}: {
  id: number;
  hero?: boolean;
}) {
  if(id===22)return <svg className="illustration" viewBox="0 0 360 200" aria-hidden="true"><rect width="360" height="200" fill="var(--scene-bg)"/><g fill="none" stroke="var(--scene-edge)" strokeWidth="4"><path d="M70 25H290M125 25V60M210 25V60"/><circle cx="210" cy="65" r="25"/><circle cx="150" cy="125" r="25"/><path d="M125 30V125a25 25 0 0 0 50 0V65a35 35 0 0 1 70 0V160"/><path d="M150 150V165"/></g><rect x="123" y="164" width="54" height="25" rx="5" fill="var(--scene-teal)"/><path d="M245 150v30m-8-8 8 8 8-8" fill="none" stroke="var(--scene-warmInk)" strokeWidth="4"/></svg>;
  if(id>=19)return <svg className="illustration" viewBox="0 0 360 200" aria-hidden="true"><rect width="360" height="200" fill="var(--scene-bg)"/><g fill="none" stroke="var(--scene-teal)" strokeWidth="2"><path d="M50 100C50 10 310 10 310 100M50 100C50 190 310 190 310 100M50 100H310"/>{[85,150,220,280].map(x=><path key={x} d={"M"+x+" 96l6 4-6 4"}/>)}</g><rect x="105" y="78" width="75" height="44" rx="6" fill="#b23d55"/><rect x="180" y="78" width="75" height="44" rx="6" fill="#295fa5"/><text x="139" y="108" fill="white" fontSize="22">N</text><text x="210" y="108" fill="white" fontSize="22">S</text>{id>=20&&<g stroke="var(--scene-warmInk)" fill="none" strokeWidth="3">{[0,1,2,3,4,5].map(i=><ellipse key={i} cx={169+i*8} cy="100" rx="13" ry="60"/>)}</g>}</svg>;
  if(id>=15)return <svg className="illustration" viewBox="0 0 360 200" aria-hidden="true"><rect width="360" height="200" fill="var(--scene-bg)"/>{id<17?<g fill="none" stroke="var(--scene-edge)" strokeWidth="3"><path d="M60 95V45H140M220 45H300V155H60V115M170 30V65m15-40v45M140 45h30m15 0h35"/><path d="M130 140h100v30H130zM60 95h0M45 95h30m-30 20h30"/><path d="M60 155H130M230 155H300"/></g>:<g fill="none" strokeWidth="3"><path d="M20 110H340M180 30V170" stroke="var(--scene-edge)"/><path d="M70 110V55l-8 10m8-10 8 10M70 55H180L285 145M70 55 285 145" stroke="var(--scene-blue)"/><path d={id===17?'M190 25Q150 100 190 175':'M180 25Q215 100 180 175Q145 100 180 25'} stroke="var(--scene-teal)"/></g>}</svg>;
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      aria-hidden="true"
      className={hero ? "hero-illustration" : "illustration"}
    >
      <defs>
        <pattern
          id={`grid${id}${hero}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path d="M 24 0 L 0 0 0 24" stroke="var(--scene-grid)" strokeWidth=".6" />
        </pattern>
        <linearGradient id={`wash${id}${hero}`} x2="1" y2="1">
          <stop stopColor="var(--scene-bg)" />
          <stop offset="1" stopColor="var(--scene-bg)" />
        </linearGradient>
      </defs>
      <rect width="360" height="200" rx="14" fill={`url(#wash${id}${hero})`} />
      <rect width="360" height="200" fill={`url(#grid${id}${hero})`} />
      {id === 9 || hero ? (
        <>
          <path
            d="M105 35H255"
            stroke="var(--scene-edge)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M180 39V156" stroke="var(--scene-guide)" strokeDasharray="5 5" />
          <path d="M180 39L241 140" stroke="var(--scene-edge)" strokeWidth="2.5" />
          <path
            d="M180 83A44 44 0 0 1 203 77"
            stroke="var(--scene-warmInk)"
            strokeWidth="1.5"
          />
          <circle cx="180" cy="39" r="5" fill="var(--scene-edge)" />
          <circle
            cx="241"
            cy="140"
            r="18"
            fill="var(--scene-warm)"
            stroke="var(--scene-edge)"
            strokeWidth="2"
          />
          <circle cx="237" cy="135" r="5" fill="var(--scene-highlight)" />
          <path
            d="M241 140Q289 113 294 72"
            stroke="var(--scene-edge)"
            strokeDasharray="4 5"
          />
          <path d="M290 80L294 72L299 80" stroke="var(--scene-edge)" />
        </>
      ) : id <= 2 || id === 5 || id === 7 ? (
        <>
          <path d="M30 148H330" stroke="var(--scene-edge)" strokeWidth="3" />
          <path
            d="M70 93H143V139H70Z"
            fill="var(--scene-body)"
            stroke="var(--scene-edge)"
            strokeWidth="2"
          />
          <circle cx="84" cy="143" r="8" fill="var(--scene-wheel)" />
          <circle cx="130" cy="143" r="8" fill="var(--scene-wheel)" />
          <path
            d="M164 110H244M234 101L245 110L234 119"
            stroke="var(--scene-warmInk)"
            strokeWidth="2.5"
          />
          {id === 7 && (
            <rect
              x="251"
              y="103"
              width="60"
              height="37"
              rx="4"
              fill="var(--scene-warm)"
            />
          )}
        </>
      ) : id === 3 || id === 4 ? (
        <>
          <path d="M30 165H330" stroke="var(--scene-edge)" strokeWidth="3" />
          <path
            d={id === 3 ? "M180 40V160" : "M60 160Q145 -35 296 160"}
            stroke="var(--scene-edge)"
            strokeWidth="2"
            strokeDasharray="5 6"
          />
          <circle
            cx={id === 3 ? 180 : 145}
            cy={id === 3 ? 65 : 71}
            r="15"
            fill="var(--scene-warm)"
          />
          <path
            d="M190 95V130M184 121L190 131L196 121"
            stroke="var(--scene-teal)"
            strokeWidth="2"
          />
        </>
      ) : id === 6 ? (
        <>
          <path
            d="M50 155H312L75 57Z"
            fill="var(--scene-fill)"
            stroke="var(--scene-edge)"
            strokeWidth="2"
          />
          <rect
            x="153"
            y="65"
            width="45"
            height="35"
            rx="3"
            transform="rotate(23 153 65)"
            fill="var(--scene-warm)"
          />
          <path
            d="M173 101V146M167 137L173 147L179 137"
            stroke="var(--scene-teal)"
            strokeWidth="2"
          />
        </>
      ) : id === 8 ? (
        <>
          <path d="M45 45Q180 260 315 45" stroke="var(--scene-edge)" strokeWidth="5" />
          <circle cx="92" cy="105" r="15" fill="var(--scene-warm)" />
          <path
            d="M219 45H241M219 58H264M219 71H281"
            stroke="var(--scene-teal)"
            strokeWidth="5"
          />
        </>
      ) : id === 10 ? (
        <>
          <path
            d="M55 45V155M55 112H75L83 95L98 129L113 95L128 129L143 95L158 129L173 112H194"
            stroke="var(--scene-edge)"
            strokeWidth="3"
          />
          <rect x="194" y="88" width="55" height="48" rx="5" fill="var(--scene-warm)" />
          <path d="M40 148H320" stroke="var(--scene-edge)" strokeWidth="3" />
        </>
      ) : id === 11 ? (
        <>
          <path
            d="M0 50H75Q150 50 150 80H210Q210 50 285 50H360V150H285Q210 150 210 120H150Q150 150 75 150H0Z"
            fill="var(--scene-fill)"
            stroke="var(--scene-edge)"
            strokeWidth="2"
          />
          {[80, 100, 120].map((y) => (
            <path
              key={y}
              d={`M0 ${y}Q130 ${y} 160 ${100 + (y - 100) * 0.35}H200Q230 ${y} 360 ${y}`}
              stroke="var(--scene-flow)"
              strokeWidth="2"
              strokeDasharray="5 8"
            />
          ))}
        </>
      ) : id === 12 ? (
        <>
          <path d="M75 40V163H185V40" stroke="var(--scene-edge)" strokeWidth="4" />
          <path d="M78 75H182V160H78Z" fill="var(--scene-fill)" />
          <path d="M185 110Q260 105 290 165" stroke="var(--scene-teal)" strokeWidth="4" />
          <path d="M78 75H182" stroke="var(--scene-teal)" strokeWidth="2" />
        </>
      ) : (
        <>
          {[45, 70, 100, 130, 155].map((y) => (
            <path
              key={y}
              d={`M0 ${y}C90 ${y} 95 ${y < 100 ? y - 32 : y + 32} 180 ${y < 100 ? y - 32 : y + 32}S270 ${y} 360 ${y}`}
              stroke="var(--scene-flow)"
              strokeWidth="1.5"
            />
          ))}
          {id === 13 ? (
            <path
              d="M128 100C128 43 185 38 250 100C185 162 128 157 128 100Z"
              fill="var(--scene-warm)"
              stroke="var(--scene-edge)"
              strokeWidth="2"
            />
          ) : (
            <path
              d="M110 103C115 52 189 70 278 106C210 108 144 118 110 103Z"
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
