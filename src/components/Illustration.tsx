export function Illustration({
  id,
  hero = false,
}: {
  id: number;
  hero?: boolean;
}) {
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
          <path d="M 24 0 L 0 0 0 24" stroke="#cadbd0" strokeWidth=".6" />
        </pattern>
        <linearGradient id={`wash${id}${hero}`} x2="1" y2="1">
          <stop stopColor="#deece2" />
          <stop offset="1" stopColor="#edf1e7" />
        </linearGradient>
      </defs>
      <rect width="360" height="200" rx="14" fill={`url(#wash${id}${hero})`} />
      <rect width="360" height="200" fill={`url(#grid${id}${hero})`} />
      {id === 9 || hero ? (
        <>
          <path
            d="M105 35H255"
            stroke="#9eb8a8"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M180 39V156" stroke="#a0bbaa" strokeDasharray="5 5" />
          <path d="M180 39L241 140" stroke="#587e72" strokeWidth="2.5" />
          <path
            d="M180 83A44 44 0 0 1 203 77"
            stroke="#c58d54"
            strokeWidth="1.5"
          />
          <circle cx="180" cy="39" r="5" fill="#59887a" />
          <circle
            cx="241"
            cy="140"
            r="18"
            fill="#d8a16b"
            stroke="#b67c47"
            strokeWidth="2"
          />
          <circle cx="237" cy="135" r="5" fill="#edc69f" />
          <path
            d="M241 140Q289 113 294 72"
            stroke="#7eaa95"
            strokeDasharray="4 5"
          />
          <path d="M290 80L294 72L299 80" stroke="#7eaa95" />
        </>
      ) : id <= 2 || id === 5 || id === 7 ? (
        <>
          <path d="M30 148H330" stroke="#9fb5a4" strokeWidth="3" />
          <path
            d="M70 93H143V139H70Z"
            fill="#5d9d98"
            stroke="#407c79"
            strokeWidth="2"
          />
          <circle cx="84" cy="143" r="8" fill="#678477" />
          <circle cx="130" cy="143" r="8" fill="#678477" />
          <path
            d="M164 110H244M234 101L245 110L234 119"
            stroke="#b98857"
            strokeWidth="2.5"
          />
          {id === 7 && (
            <rect
              x="251"
              y="103"
              width="60"
              height="37"
              rx="4"
              fill="#d6a06c"
            />
          )}
        </>
      ) : id === 3 || id === 4 ? (
        <>
          <path d="M30 165H330" stroke="#9fb5a4" strokeWidth="3" />
          <path
            d={id === 3 ? "M180 40V160" : "M60 160Q145 -35 296 160"}
            stroke="#8aaea0"
            strokeWidth="2"
            strokeDasharray="5 6"
          />
          <circle
            cx={id === 3 ? 180 : 145}
            cy={id === 3 ? 65 : 71}
            r="15"
            fill="#d9a16c"
          />
          <path
            d="M190 95V130M184 121L190 131L196 121"
            stroke="#5d9894"
            strokeWidth="2"
          />
        </>
      ) : id === 6 ? (
        <>
          <path
            d="M50 155H312L75 57Z"
            fill="#ccddc7"
            stroke="#9fb59d"
            strokeWidth="2"
          />
          <rect
            x="153"
            y="65"
            width="45"
            height="35"
            rx="3"
            transform="rotate(23 153 65)"
            fill="#d69f69"
          />
          <path
            d="M173 101V146M167 137L173 147L179 137"
            stroke="#6d9791"
            strokeWidth="2"
          />
        </>
      ) : id === 8 ? (
        <>
          <path d="M45 45Q180 260 315 45" stroke="#86a694" strokeWidth="5" />
          <circle cx="92" cy="105" r="15" fill="#d8a06a" />
          <path
            d="M219 45H241M219 58H264M219 71H281"
            stroke="#6faaa0"
            strokeWidth="5"
          />
        </>
      ) : id === 10 ? (
        <>
          <path
            d="M55 45V155M55 112H75L83 95L98 129L113 95L128 129L143 95L158 129L173 112H194"
            stroke="#709a89"
            strokeWidth="3"
          />
          <rect x="194" y="88" width="55" height="48" rx="5" fill="#d6a06b" />
          <path d="M40 148H320" stroke="#9fb5a4" strokeWidth="3" />
        </>
      ) : id === 11 ? (
        <>
          <path
            d="M0 50H75Q150 50 150 80H210Q210 50 285 50H360V150H285Q210 150 210 120H150Q150 150 75 150H0Z"
            fill="#c6e1d9"
            stroke="#88afa1"
            strokeWidth="2"
          />
          {[80, 100, 120].map((y) => (
            <path
              key={y}
              d={`M0 ${y}Q130 ${y} 160 ${100 + (y - 100) * 0.35}H200Q230 ${y} 360 ${y}`}
              stroke="#70aaa0"
              strokeWidth="2"
              strokeDasharray="5 8"
            />
          ))}
        </>
      ) : id === 12 ? (
        <>
          <path d="M75 40V163H185V40" stroke="#89a99a" strokeWidth="4" />
          <path d="M78 75H182V160H78Z" fill="#b6d8ce" />
          <path d="M185 110Q260 105 290 165" stroke="#6ca8a1" strokeWidth="4" />
          <path d="M78 75H182" stroke="#6ca8a1" strokeWidth="2" />
        </>
      ) : (
        <>
          {[45, 70, 100, 130, 155].map((y) => (
            <path
              key={y}
              d={`M0 ${y}C90 ${y} 95 ${y < 100 ? y - 32 : y + 32} 180 ${y < 100 ? y - 32 : y + 32}S270 ${y} 360 ${y}`}
              stroke="#83b1a3"
              strokeWidth="1.5"
            />
          ))}
          {id === 13 ? (
            <path
              d="M128 100C128 43 185 38 250 100C185 162 128 157 128 100Z"
              fill="#d9ac7c"
              stroke="#b68b5f"
              strokeWidth="2"
            />
          ) : (
            <path
              d="M110 103C115 52 189 70 278 106C210 108 144 118 110 103Z"
              fill="#d9ac7c"
              stroke="#b68b5f"
              strokeWidth="2"
            />
          )}
        </>
      )}
    </svg>
  );
}
