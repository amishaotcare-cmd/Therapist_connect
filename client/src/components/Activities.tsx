import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { serviceGroups } from "@/lib/practice";

function Playroom() {
  return (
    <>
      <defs>
        <linearGradient id="maple" x2="0.9" y2=".25">
          <stop stopColor="#b36436"/><stop offset=".28" stopColor="#f6bd78"/>
          <stop offset=".62" stopColor="#f9cf92"/><stop offset="1" stopColor="#b86739"/>
        </linearGradient>
        <radialGradient id="bead" cx=".3" cy=".25" r=".8">
          <stop stopColor="#ffbb91"/><stop offset=".5" stopColor="#e87051"/><stop offset="1" stopColor="#b94834"/>
        </radialGradient>
        <linearGradient id="glaze" x2=".04" y2="1">
          <stop stopColor="#fff" stopOpacity=".55"/><stop offset=".45" stopColor="#fff" stopOpacity="0"/>
          <stop offset="1" stopColor="#632c12" stopOpacity=".32"/>
        </linearGradient>
      </defs>
      <path fill="#fff5d8" d="M54 224C21 136 99 45 204 46S420 107 399 206 89 318 54 224"/>
      <ellipse cx="221" cy="264" rx="176" ry="18" fill="#bd7138" opacity=".24"/>
      <g className="toy-base">
        <rect x="161" y="66" width="28" height="178" rx="14" fill="url(#maple)"/>
        <path d="M75 235Q71 274 175 274T275 235" fill="#ae5d35"/>
        <ellipse cx="175" cy="236" rx="100" ry="21" fill="url(#maple)"/>
        <path d="M89 251Q164 279 261 251" fill="none" stroke="#e8a263" strokeWidth="4"/>
        {["#388579", "#91b77d", "#f0b136", "#ee8d54"].map((fill, i) => {
          const x = 82 + i * 12, y = 198 - i * 36, width = 350 - x * 2;
          return (
            <g key={fill} className={`toy-ring piece-${i}`}>
              <rect x={x} y={y} width={width} height="45" rx="22" fill={fill}/>
              <rect x={x} y={y} width={width} height="45" rx="22" fill="url(#glaze)"/>
              <path d={`M${x+13} ${y+14}q6-7 24-7`} fill="none" stroke="#fff5c8" strokeWidth="4" opacity=".7" strokeLinecap="round"/>
            </g>
          );
        })}
        <circle className="toy-ring piece-4" cx="175" cy="64" r="31" fill="url(#bead)"/>
      </g>
      <g className="toy-car">
        <path d="M248 226Q266 215 286 211L304 175Q309 166 324 166H350Q364 166 370 179L389 213 406 220Q416 225 416 253H238Z" fill="#d46146"/>
        <path d="M248 218Q266 207 286 203L304 167Q309 158 324 158H350Q364 158 370 171L389 205 406 212Q416 217 416 245H238Q237 229 248 218" fill="#f48b62"/>
        <path d="M298 204 312 174Q314 169 321 169H331V204ZM340 169H348Q358 169 362 178L375 204H340Z" fill="#ffefc9"/>
        <rect x="236" y="229" rx="5" width="20" height="12" fill="#ffdf70"/>
        {[282,376].map(x=>(
          <g className="wheel" key={x}>
            <circle cx={x} cy="249" r="27" fill="#214e45"/>
            <circle cx={x} cy="249" r="16" fill="url(#maple)"/>
            <circle cx={x} cy="249" r="7" fill="#b97347"/>
            <path d={`M${x} 227l-5 2`} stroke="#87ad99" strokeWidth="4" strokeLinecap="round"/>
          </g>
        ))}
      </g>
      <path className="pop-lines" d="M242 72l27-12m-20 34 31 3m-52-47 13-23" stroke="#c36043" fill="none" strokeWidth="6" strokeLinecap="round"/>
    </>
  );
}

function Planner() {
  return (
    <>
      <path d="M54 225C9 132 123 43 236 40 409 35 456 193 354 250 254 308 102 305 54 225" fill="#f4effd"/>
      <g transform="rotate(-8 210 165)">
        <g className="planner">
          <rect x="92" y="42" width="250" height="236" rx="20" fill="#706299"/>
          <rect x="89" y="32" width="250" height="237" rx="20" fill="#ac96d5"/>
          <path d="M322 89h32q7 0 7 7v22q0 7-7 7h-32" fill="#ef946b"/>
          <path d="M322 138h32q7 0 7 7v22q0 7-7 7h-32" fill="#4a947d"/>
          <rect x="102" y="45" width="222" height="213" rx="12" fill="#e6ceaa"/>
          <rect x="102" y="39" width="222" height="213" rx="12" fill="#fffbeb"/>
          <path d="M102 88V52Q102 39 115 39H310Q324 39 324 52V88" fill="#ffcc70"/>
          {[127,161,195,229,263,297].map(x=>(
            <g key={x}>
              <circle cx={x} cy="59" r="7" fill="#9d6239"/>
              <rect x={x-4} y="22" width="8" height="39" rx="4" fill="#46645b"/>
              <path d={`M${x-1} 27v22`} stroke="#b3d1b7" strokeWidth="2" />
            </g>
          ))}
          {[113,158,203].map((y,i)=>(
            <g key={y}>
              <rect x="125" y={y} width="24" height="24" rx="6" fill="#e0eddb" stroke="#9abcaa" strokeWidth="2"/>
              <path d={`M170 ${y+6}h${115-i*12}m-${115-i*12} 12h${66+i*8}`} stroke="#85a69c" strokeWidth="6" strokeLinecap="round"/>
              <path className={`tick piece-${i}`} pathLength="1" d={`M130 ${y+10}l8 9 16-23`} stroke="#157161" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            </g>
          ))}
        </g>
      </g>
      <g className="planner-pen">
        <g transform="translate(301 260) rotate(24)">
          <path d="M0 0-15-38V-198H15V-38Z" fill="#f5c484"/>
          <path d="M-15-38V-197H15V-38L7-43 0-37-7-43Z" fill="#eb8d40"/>
          <path d="M-15-38V-197H-7V-43Z" fill="#ffdf78"/>
          <path d="M-7-43V-197H7V-43L0-37Z" fill="#ffbb43"/>
          <path d="M-5-13H5L0 0Z" fill="#30413a"/>
          <rect x="-15" y="-222" width="30" height="35" rx="8" fill="#e17b6e"/>
          <path d="M-16-196H16V-177H-16Z" fill="#497b6d"/>
          <path d="M-16-192H16M-16-181H16" stroke="#b1dac8" strokeWidth="3"/>
        </g>
      </g>
      <path className="pop-lines" d="M48 80l24 9M62 53l17 18M91 41l4 19" stroke="#8272a9" strokeLinecap="round" strokeWidth="6" fill="none"/>
    </>
  );
}

function Morning() {
  return (
    <>
      <defs>
        <linearGradient id="stoneware">
          <stop stopColor="#337263"/><stop offset=".22" stopColor="#83b6a2"/><stop offset=".6" stopColor="#5a9986"/><stop offset="1" stopColor="#2d6a60"/>
        </linearGradient>
      </defs>
      <path d="M74 245V150a146 130 0 0 1 292 0V245Z" fill="#fff1d3"/>
      <g className="morning-sun" fill="#f9ba4e">
        <circle cx="246" cy="97" r="34"/>
        <path d="M246 44v-9m-54 62h-10m118 0h10m-103-37-9-9m88 9 9-9" stroke="#e8a134" strokeWidth="6" strokeLinecap="round"/>
      </g>
      <ellipse cx="224" cy="255" rx="194" ry="23" fill="#ab5738" opacity=".2"/>
      <g className="houseplant">
        <path d="M131 196Q133 114 91 58m44 136q7-78 47-96m-55 62-57-35" stroke="#316c50" strokeWidth="6" fill="none"/>
        <path className="leaf-one" d="M112 97Q59 99 56 33 121 33 112 97" fill="#569261"/>
        <path className="leaf-two" d="M146 139Q137 71 208 78 206 134 146 139" fill="#83ad64"/>
        <path className="leaf-three" d="M112 155Q51 174 34 109 94 92 112 155" fill="#497f57"/>
        <path d="M82 172H174L160 252Q125 264 97 252Z" fill="#bf5e40"/>
        <path d="M85 179H157L148 247Q126 254 96 246Z" fill="#e88659"/>
        <rect x="75" y="166" width="104" height="21" rx="6" fill="#ea976f"/>
        <path d="M96 207Q125 214 158 206M98 216Q124 223 157 215" fill="none" stroke="#ffe2ab" strokeWidth="4"/>
      </g>
      <g className="teacup">
        <ellipse cx="279" cy="256" rx="124" ry="25" fill="#c47847"/>
        <ellipse cx="279" cy="250" rx="124" ry="23" fill="#ffdab0"/>
        <ellipse cx="279" cy="250" rx="84" ry="15" fill="#ce8e5c"/>
        <path d="M351 174C425 130 423 233 333 231" fill="none" stroke="#437e6e" strokeWidth="18"/>
        <path d="M351 168C425 124 423 227 333 225" fill="none" stroke="#7fb69c" strokeWidth="7"/>
        <path d="M190 155Q192 258 278 258T366 155" fill="url(#stoneware)"/>
        <ellipse cx="278" cy="155" rx="88" ry="22" fill="#c2dbc0"/>
        <ellipse cx="278" cy="157" rx="79" ry="16" fill="#995832"/>
        <path d="M278 168C238 155 253 140 278 153 306 140 318 155 278 168" fill="#ffe5be"/>
        <path d="M210 186Q214 207 229 219" fill="none" stroke="#ccead5" strokeWidth="7" strokeLinecap="round" opacity=".6"/>
        <g stroke="#fffcf0" fill="none" strokeWidth="6" strokeLinecap="round">
          {[258,283,308].map((x,i)=><path key={x} className={`steam piece-${i}`} d={`M${x} 134c15-23-15-32 0-55`} />)}
        </g>
      </g>
    </>
  );
}

const scenes = { children: Playroom, teens: Planner, adults: Morning };
const labels = { children: "Stack the rings", teens: "Check off the list", adults: "Start the morning" };

export function Activity({ id }: { id: typeof serviceGroups[number]["id"] }) {
  const Scene = scenes[id];
  const frame = useRef<HTMLDivElement>(null);
  const [play, replay] = useState(0);

  useEffect(() => {
    if (!frame.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) replay(n => n + 1);
    }, { threshold: .38 });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className="activity-stage">
      <svg key={play} className={play ? "playing" : ""} viewBox="0 0 450 310" aria-hidden="true">
        <Scene />
      </svg>
      <button type="button" onClick={() => replay(n => n + 1)} aria-label={`Replay animation: ${labels[id]}`}>
        <RotateCcw size={17}/> {labels[id]}
      </button>
    </div>
  );
}
