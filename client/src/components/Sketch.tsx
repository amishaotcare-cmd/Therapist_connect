function Target() {
  return (
    <>
      <g className="sketch-pop">
        <path d="M78 206 123 98 175 203M122 98 117 196" strokeWidth="10" stroke="#9f673e"/>
        <circle cx="133" cy="112" r="81" fill="#bc5841"/>
        <circle cx="125" cy="109" r="81" fill="#ed8964"/>
        <circle cx="125" cy="109" r="62" fill="#fff4da"/>
        <circle cx="125" cy="109" r="46" fill="#ef9670"/>
        <circle cx="125" cy="109" r="28" fill="#fff4da"/>
        <circle cx="125" cy="109" r="12" fill="#c75a3e"/>
      </g>
      <g className="dart">
        <path d="M125 109 266 27" strokeWidth="7"/>
        <path fill="#ffcb60" d="M225 51 236 20 276 4 265 29 294 33 256 53Z"/>
        <path d="M225 51 266 27"/>
      </g>
      <path className="ink-line" pathLength="1" d="M220 123l30 7m-43 16 26 23M44 44 26 23m8 36L9 50"/>
    </>
  );
}

function Kite() {
  return (
    <>
      <path className="ink-line" pathLength="1" d="M16 176C61 215 111 186 93 158S41 180 94 195Q146 207 186 144"/>
      <path d="M122 193l7-17 6 11 17 2-7 14-11-13Z" fill="#e7866d"/>
      <g className="kite">
        <path d="M124 65 182 9 273 36 185 153Z" fill="#ffce66"/>
        <path d="M124 65 182 9 192 55Z" fill="#e47557"/>
        <path d="M192 55 273 36 185 153Z" fill="#6bab96"/>
        <path d="M182 9 192 55 185 153M124 65 192 55 273 36"/>
      </g>
      <path d="M16 108Q4 81 36 81C47 44 96 52 93 80Q119 81 112 108Z" fill="#fff"/>
      <path className="ink-line" pathLength="1" d="M236 146q28-4 46-26m-30 49q27-6 32-17M98 39 70 21"/>
    </>
  );
}

function Laces() {
  return (
    <>
      <g className="sketch-pop">
        <path d="M25 168 38 85Q66 95 95 74L125 53 195 123Q208 132 247 136 281 140 279 175Z" fill="#82bda5"/>
        <path d="M30 125Q98 128 100 178L26 173Z" fill="#408776"/>
        <path d="M26 164Q140 182 278 161Q293 171 275 187 145 205 26 185Q18 181 26 164" fill="#fff1d1"/>
        <path d="M115 135Q149 124 164 139T222 152" stroke="#fff1d1" strokeWidth="11"/>
        <path d="M137 94 155 77m-3 32 19-17m-3 32 18-17" strokeWidth="7"/>
      </g>
      <path className="ink-line" pathLength="1" d="M45 59C-3 15 94 5 131 68 60 41 81 9 106 29Q125 41 131 68C124 2 189 1 162 42L131 68Q176 35 230 82" stroke="#c45e40" strokeWidth="6"/>
      <path d="M230 31q3 21 20 24-17 0-20 21-1-21-19-21 18-3 19-24" fill="#fbcb59"/>
    </>
  );
}

function Together() {
  return (
    <>
      <g className="sketch-pop">
        <path d="M22 184Q23 105 76 106T125 184Z" fill="#ef9271"/>
        <circle cx="74" cy="75" r="32" fill="#ffca93"/>
        <path d="M40 82Q32 23 82 38 113 43 108 78 84 57 62 61 60 76 40 82Z" fill="#445852"/>
        <path d="M177 184Q181 105 232 105T282 184Z" fill="#70af9b"/>
        <circle cx="233" cy="73" r="34" fill="#efb687"/>
        <path d="M197 79Q182 61 200 49 195 21 229 32 253 18 261 43 287 49 267 79 253 63 244 58 222 71 197 61Z" fill="#614836"/>
        <path d="M102 198Q104 149 149 149T198 198Z" fill="#f8c558"/>
        <circle cx="149" cy="122" r="27" fill="#ffcf93"/>
        <path d="M121 120Q117 88 143 94 170 81 176 119 156 108 151 108 136 121 121 120Z" fill="#7a5239"/>
        <path d="M68 85q8 9 16 0m140 0q8 9 16 0m-98 47q7 7 14 0" />
        <path d="M46 147Q76 189 120 163M256 147Q226 189 180 163" strokeWidth="11" stroke="#e8a572"/>
      </g>
      <path className="sketch-heart" d="M149 66C73 19 133-11 149 25 164-11 226 19 149 66Z" fill="#ea775b"/>
    </>
  );
}

export function Sketch({ index }: { index: number }) {
  const Drawing = [Target, Kite, Laces, Together][index];
  return (
    <svg viewBox="0 0 300 220" className="sketch" fill="none" stroke="#2d574b" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
