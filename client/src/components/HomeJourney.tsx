export function SessionScene() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 360" className="session-scene" data-reveal="">
      <defs>
        <linearGradient id="case" x2=".6" y2="1">
          <stop stopColor="#fff7dc"/><stop offset="1" stopColor="#afc9bc"/>
        </linearGradient>
        <linearGradient id="walls" x2=".85" y2="1">
          <stop stopColor="#ffecb8"/><stop offset="1" stopColor="#f0a65c"/>
        </linearGradient>
      </defs>
      <ellipse cx="263" cy="309" rx="240" ry="22" fill="#0d322c"/>
      <g className="little-house">
        <rect x="368" y="65" width="32" height="78" rx="6" fill="#c46142"/>
        <path d="M201 137 321 36 440 137V293H201Z" fill="url(#walls)"/>
        <path d="M185 147 320 29 457 147" fill="none" stroke="#b45438" strokeWidth="28" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M185 139 320 21 457 139" fill="none" stroke="#ef8660" strokeWidth="24" strokeLinejoin="round" strokeLinecap="round"/>
        <circle cx="321" cy="103" r="25" fill="#376d62" stroke="#fff5cf" strokeWidth="7"/>
        <rect x="352" y="160" width="62" height="72" rx="6" fill="#68988d" stroke="#fff4d1" strokeWidth="7"/>
        <path d="M321 78v50m-24-25h48m38 57v72m-30-36h60" stroke="#fff4d1" strokeWidth="5"/>
        <g className="garden">
          <path d="M430 290Q376 250 414 235Q398 202 432 205Q445 152 467 194Q502 206 479 242Q507 267 460 290" fill="#93bd80"/>
          <path d="M449 298V211m0 39-19-24m19 41 21-34" stroke="#477654" strokeWidth="6" strokeLinecap="round" fill="none"/>
        </g>
      </g>
      <g className="laptop-lid">
        <rect x="65" y="115" width="276" height="186" rx="17" fill="url(#case)"/>
        <rect x="70" y="120" width="266" height="178" rx="13" fill="#226855"/>
        <rect x="80" y="133" width="246" height="153" rx="8" fill="#fdf5dc"/>
        <circle cx="203" cy="127" r="3" fill="#a7cbbb"/>
        <g className="call-heart">
          <circle cx="203" cy="202" r="46" fill="#f8d3a1"/>
          <path d="M203 229C138 186 192 159 203 192 217 159 267 186 203 229Z" fill="#d5694a"/>
          <path d="M127 185l12 7m-14 12 12-2m141-15-11 6m15 11-12-1" fill="none" stroke="#ecaa3f" strokeWidth="5" strokeLinecap="round"/>
        </g>
        <g fill="#57937b"><circle cx="181" cy="267" r="7"/><circle cx="225" cy="267" r="7"/></g>
        <circle cx="203" cy="267" r="7" fill="#ef8660"/>
      </g>
      <path d="M26 294H379Q377 313 349 313H54Q26 313 26 294Z" fill="url(#case)"/>
      <path d="M171 294H235Q234 300 227 301H181Q173 300 171 294Z" fill="#679888"/>
      <path className="scene-spark" d="M85 22Q87 50 108 52 87 54 85 82 83 54 62 52 83 50 85 22M118 55Q119 72 132 73 119 75 118 91 117 75 103 73 117 72 118 55" fill="#ffce70"/>
    </svg>
  );
}

const flight = "M45 98C149 12 243 16 311 68S474 135 490 67C510 -11 385 20 436 84S640 130 749 40";

export function PaperPlane() {
  return (
    <svg className="flight" viewBox="0 0 800 158" aria-hidden="true" data-reveal="">
      <path d={flight} fill="none" stroke="#74978a" strokeWidth="2.5" strokeDasharray="8 10" strokeLinecap="round" />
      <g className="paper-plane" style={{ offsetPath: `path("${flight}")` }}>
        <path d="M-38-25 42 0-38 24-21 1Z" fill="#e19537" />
        <path d="M-38-25 42 0-23-5Z" fill="#ffcf68" />
        <path d="M-23-5 42 0-20 6-30 15Z" fill="#b66839" />
        <path d="M-38 24 42 0-19 4Z" fill="#f7b949" />
      </g>
    </svg>
  );
}
