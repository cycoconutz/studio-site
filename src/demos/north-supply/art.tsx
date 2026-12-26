import type { ReactNode } from 'react';
import type { ProductArtKey } from './data';

const INK = '#1E1B16';
const FOREST = '#234D3C';
const DEEP = '#18362A';
const RUST = '#C4552D';
const BONE = '#F5EFE4';
const GOLD = '#D9A441';
const MOSS = '#6C7F55';
const TAN = '#C9B28B';

function Ground() {
  return <ellipse cx="100" cy="134" rx="64" ry="7" fill={INK} opacity="0.12" />;
}

const drawings: Record<ProductArtKey, ReactNode> = {
  pack: (
    <>
      <Ground />
      <path
        d="M60 116 Q42 118 40 100 Q40 88 54 90"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M140 116 Q158 118 160 100 Q160 88 146 90"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M64 52 Q64 34 100 34 Q136 34 136 52 L146 118 Q146 132 132 132 H68 Q54 132 54 118 Z"
        fill={FOREST}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M66 52 Q100 38 134 52 L139 74 Q100 60 61 74 Z"
        fill={RUST}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="74" y="90" width="52" height="30" rx="5" fill={BONE} stroke={INK} strokeWidth="2.5" />
      <path d="M88 52 V88 M112 52 V88" stroke={INK} strokeWidth="3" />
      <rect x="92" y="82" width="16" height="11" rx="2" fill={GOLD} stroke={INK} strokeWidth="2" />
      <path d="M92 22 Q100 14 108 22" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M62 96 H74 M126 96 H138" stroke={BONE} strokeWidth="2.5" opacity="0.6" />
      <path d="M100 12 V34" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  daypack: (
    <>
      <Ground />
      <path
        d="M74 58 Q60 70 62 104"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M126 58 Q140 70 138 104"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M70 62 Q70 44 100 44 Q130 44 130 62 L135 120 Q135 132 122 132 H78 Q65 132 65 120 Z"
        fill={MOSS}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M72 60 Q100 48 128 60"
        fill="none"
        stroke={BONE}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="80" y="88" width="40" height="30" rx="6" fill={BONE} stroke={INK} strokeWidth="2.5" />
      <path d="M100 64 V88" stroke={INK} strokeWidth="2.5" strokeDasharray="4 4" />
      <rect x="93" y="79" width="14" height="9" rx="2" fill={RUST} stroke={INK} strokeWidth="2" />
      <path d="M92 32 Q100 24 108 32" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M88 106 H112" stroke={INK} strokeWidth="2" opacity="0.5" />
    </>
  ),
  tent: (
    <>
      <Ground />
      <circle cx="164" cy="30" r="14" fill={GOLD} />
      <path
        d="M22 128 L100 32 L178 128 Z"
        fill={BONE}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M84 128 L100 94 L116 128 Z"
        fill={FOREST}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M22 128 L100 32" stroke={RUST} strokeWidth="4" strokeLinecap="round" />
      <path d="M100 32 V12" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M100 14 L122 22 L100 28 Z" fill={RUST} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M24 128 L10 138 M176 128 L190 138" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M64 78 L80 78 M120 78 L136 78" stroke={INK} strokeWidth="2.5" opacity="0.5" />
    </>
  ),
  tarp: (
    <>
      <Ground />
      <path
        d="M16 64 Q100 40 184 76 L182 104 Q100 72 18 96 Z"
        fill={FOREST}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M16 64 Q100 40 184 76" fill="none" stroke={RUST} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M36 58 L30 132 M164 68 L172 132" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M8 134 L40 132 M160 132 L186 134" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M100 55 V100" stroke={BONE} strokeWidth="2" strokeDasharray="4 5" opacity="0.65" />
      <circle cx="36" cy="58" r="4" fill={GOLD} stroke={INK} strokeWidth="2" />
      <circle cx="164" cy="68" r="4" fill={GOLD} stroke={INK} strokeWidth="2" />
      <path d="M18 96 Q100 78 182 104" fill="none" stroke={BONE} strokeWidth="2" opacity="0.4" />
    </>
  ),
  quilt: (
    <>
      <Ground />
      <path
        d="M34 54 Q100 28 166 54 L166 68 Q100 42 34 68 Z"
        fill={BONE}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="34" y="58" width="132" height="66" rx="9" fill={FOREST} stroke={INK} strokeWidth="3.5" />
      <path d="M42 76 H158 M42 94 H158 M42 112 H158" stroke={BONE} strokeWidth="2" strokeDasharray="6 5" opacity="0.55" />
      <path d="M34 62 Q100 46 166 62" fill="none" stroke={RUST} strokeWidth="4" />
      <rect x="24" y="118" width="152" height="11" rx="5.5" fill={RUST} stroke={INK} strokeWidth="3" />
      <circle cx="154" cy="66" r="6" fill={GOLD} stroke={INK} strokeWidth="2" />
      <path d="M154 72 V96" stroke={INK} strokeWidth="2" strokeDasharray="4 4" />
    </>
  ),
  stove: (
    <>
      <Ground />
      <path d="M54 76 L36 56 M146 76 L164 56" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="42" y="76" width="116" height="46" rx="7" fill={FOREST} stroke={INK} strokeWidth="3.5" />
      <rect x="52" y="88" width="96" height="24" rx="3" fill={BONE} stroke={INK} strokeWidth="2.5" />
      <path d="M58 100 H142" stroke={INK} strokeWidth="2" opacity="0.35" />
      <circle cx="78" cy="72" r="13" fill={INK} />
      <circle cx="122" cy="72" r="13" fill={INK} />
      <circle cx="78" cy="72" r="6" fill={RUST} />
      <circle cx="122" cy="72" r="6" fill={RUST} />
      <path d="M78 42 Q68 56 78 64 Q88 56 78 42 Z" fill={GOLD} />
      <path d="M122 42 Q112 56 122 64 Q132 56 122 42 Z" fill={GOLD} />
      <circle cx="132" cy="110" r="6" fill={RUST} stroke={INK} strokeWidth="2" />
      <path d="M64 110 H92" stroke={INK} strokeWidth="2" opacity="0.4" />
    </>
  ),
  kettle: (
    <>
      <Ground />
      <path
        d="M70 62 Q100 22 130 62"
        fill="none"
        stroke={INK}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M62 74 Q62 58 84 58 H116 Q138 58 138 74 L140 98 Q140 124 112 124 H88 Q60 124 60 98 Z"
        fill={FOREST}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M138 76 L172 58 L164 84 L142 96 Z" fill={RUST} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x="84" y="46" width="32" height="12" rx="4" fill={BONE} stroke={INK} strokeWidth="3" />
      <circle cx="100" cy="42" r="6" fill={GOLD} stroke={INK} strokeWidth="2.5" />
      <path d="M86 78 Q100 70 114 78" fill="none" stroke={BONE} strokeWidth="2.5" opacity="0.7" />
      <path d="M148 46 Q144 38 150 30 M160 44 Q156 34 164 26" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    </>
  ),
  mugs: (
    <>
      <Ground />
      <path d="M88 76 Q116 76 116 96 Q116 114 88 114" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <rect x="28" y="60" width="62" height="64" rx="9" fill={BONE} stroke={INK} strokeWidth="3.5" />
      <ellipse cx="59" cy="60" rx="31" ry="7" fill={MOSS} stroke={INK} strokeWidth="3" />
      <path d="M30 70 H88" stroke={RUST} strokeWidth="3" />
      <circle cx="42" cy="90" r="1.6" fill={INK} opacity="0.4" />
      <circle cx="62" cy="104" r="1.6" fill={INK} opacity="0.4" />
      <circle cx="50" cy="112" r="1.4" fill={INK} opacity="0.4" />
      <path d="M164 82 Q188 82 188 98 Q188 114 164 114" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <rect x="112" y="68" width="54" height="56" rx="8" fill={RUST} stroke={INK} strokeWidth="3.5" />
      <ellipse cx="139" cy="68" rx="27" ry="6.5" fill={FOREST} stroke={INK} strokeWidth="3" />
      <path d="M114 78 H164" stroke={BONE} strokeWidth="3" />
      <circle cx="126" cy="96" r="1.5" fill={BONE} opacity="0.7" />
      <circle cx="146" cy="108" r="1.5" fill={BONE} opacity="0.7" />
    </>
  ),
  anorak: (
    <>
      <Ground />
      <path
        d="M70 34 Q100 14 130 34 L138 54 L158 64 L150 100 L140 100 L140 130 H60 V100 L50 100 L42 64 L62 54 Z"
        fill={MOSS}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M76 36 Q100 58 124 36" fill={BONE} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M100 50 V130" stroke={INK} strokeWidth="3" />
      <rect x="91" y="54" width="18" height="11" rx="2" fill={RUST} stroke={INK} strokeWidth="2" />
      <rect x="68" y="96" width="28" height="24" rx="4" fill={FOREST} stroke={INK} strokeWidth="2.5" />
      <rect x="104" y="96" width="28" height="24" rx="4" fill={FOREST} stroke={INK} strokeWidth="2.5" />
      <path d="M60 130 H140" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M62 54 Q56 66 58 78 M138 54 Q144 66 142 78" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M82 68 H92 M108 68 H118" stroke={BONE} strokeWidth="2.5" opacity="0.55" />
    </>
  ),
  boots: (
    <>
      <Ground />
      <g transform="translate(18 8)">
        <path
          d="M46 48 H78 V88 L106 100 Q122 106 122 122 V128 H46 Z"
          fill={TAN}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <rect x="42" y="124" width="84" height="10" rx="4" fill={INK} />
        <path d="M46 52 H78" stroke={RUST} strokeWidth="4" />
        <path d="M84 62 L102 56 M84 74 L102 68 M86 86 L104 80" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M46 112 H104" stroke={INK} strokeWidth="2" opacity="0.35" />
      </g>
      <g transform="translate(78 22)">
        <path
          d="M46 48 H78 V88 L106 100 Q122 106 122 122 V128 H46 Z"
          fill={RUST}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <rect x="42" y="124" width="84" height="10" rx="4" fill={INK} />
        <path d="M46 52 H78" stroke={FOREST} strokeWidth="4" />
        <path d="M84 62 L102 56 M84 74 L102 68 M86 86 L104 80" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M46 112 H104" stroke={INK} strokeWidth="2" opacity="0.35" />
      </g>
    </>
  ),
  lantern: (
    <>
      <Ground />
      <path d="M70 40 Q100 6 130 40" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <rect x="74" y="38" width="52" height="13" rx="3" fill={FOREST} stroke={INK} strokeWidth="3" />
      <rect x="68" y="51" width="64" height="54" rx="16" fill="#F3D9A4" stroke={INK} strokeWidth="3.5" />
      <path d="M100 62 Q88 78 100 93 Q112 78 100 62 Z" fill={RUST} stroke={INK} strokeWidth="2.5" />
      <path d="M100 74 Q95 82 100 87 Q105 82 100 74 Z" fill={GOLD} />
      <rect x="64" y="105" width="72" height="19" rx="5" fill={FOREST} stroke={INK} strokeWidth="3.5" />
      <circle cx="100" cy="114" r="5" fill={GOLD} stroke={INK} strokeWidth="2" />
      <path d="M64 84 H56 M136 84 H144" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M76 38 L70 28 M124 38 L130 28" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M80 58 V98 M120 58 V98" stroke={INK} strokeWidth="2" opacity="0.35" />
    </>
  ),
  headlamp: (
    <>
      <Ground />
      <path d="M34 98 Q34 44 100 44 Q166 44 166 98" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <path d="M34 98 Q34 44 100 44 Q166 44 166 98" fill="none" stroke={RUST} strokeWidth="6" strokeLinecap="round" />
      <rect x="72" y="34" width="56" height="40" rx="11" fill={FOREST} stroke={INK} strokeWidth="3.5" />
      <circle cx="100" cy="54" r="11" fill={GOLD} stroke={INK} strokeWidth="3" />
      <path d="M100 54 L172 30 M100 60 L176 56 M100 66 L170 84" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M44 86 H64 M136 86 H156" stroke={BONE} strokeWidth="2.5" opacity="0.7" />
      <rect x="92" y="86" width="16" height="9" rx="2" fill={INK} />
    </>
  ),
};

export function ProductArt({ kind }: { kind: ProductArtKey }) {
  return (
    <svg className="ns-art" viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      {drawings[kind]}
    </svg>
  );
}

const pines = [
  { x: 44, y: 352, s: 1 },
  { x: 86, y: 366, s: 0.8 },
  { x: 132, y: 344, s: 1.15 },
  { x: 176, y: 378, s: 0.75 },
  { x: 470, y: 350, s: 1.05 },
  { x: 512, y: 330, s: 1.3 },
  { x: 562, y: 364, s: 0.9 },
  { x: 610, y: 342, s: 1.1 },
];

export function HeroScene() {
  return (
    <svg className="ns-hero-scene" viewBox="0 0 640 460" role="img" aria-labelledby="ns-scene-title">
      <title id="ns-scene-title">
        Illustrated poster of a tent at the foot of pine-covered ridges under a low sun
      </title>
      <rect width="640" height="460" fill="#EFE3CE" />
      <circle cx="462" cy="124" r="66" fill={GOLD} />
      <circle cx="462" cy="124" r="92" fill="none" stroke={RUST} strokeWidth="2" strokeDasharray="3 9" opacity="0.7" />
      <path d="M0 298 L118 186 L214 262 L328 146 L438 256 L540 196 L640 282 V460 H0 Z" fill="#B9C3A5" />
      <path d="M0 338 L148 238 L268 326 L398 232 L520 316 L640 248 V460 H0 Z" fill={MOSS} />
      <path d="M0 382 Q158 330 318 372 T640 348 V460 H0 Z" fill={FOREST} />
      <path d="M0 428 Q160 398 326 420 T640 402 V460 H0 Z" fill={DEEP} />
      {pines.map((pine) => (
        <g key={`${pine.x}-${pine.y}`} transform={`translate(${pine.x} ${pine.y}) scale(${pine.s})`}>
          <path d="M0 -44 L20 -10 H10 L26 20 H-26 L-10 -10 H-20 Z" fill={DEEP} />
          <rect x="-3" y="20" width="6" height="14" fill={INK} />
        </g>
      ))}
      <path
        d="M338 460 Q346 418 300 396 Q266 380 304 358 Q328 344 320 332"
        fill="none"
        stroke={BONE}
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <g transform="translate(250 292)">
        <path d="M0 80 L52 0 L104 80 Z" fill={BONE} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M40 80 L52 40 L64 80 Z" fill={FOREST} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M0 80 L52 0" stroke={RUST} strokeWidth="4" />
        <path d="M52 0 V-18" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M52 -16 L72 -9 L52 -3 Z" fill={RUST} stroke={INK} strokeWidth="2" />
        <path d="M0 80 L-16 92 M104 80 L120 92" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M92 128 Q104 114 116 128 Q128 114 140 128" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M530 154 Q540 142 550 154 Q560 142 570 154" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <rect x="12" y="12" width="616" height="436" fill="none" stroke={INK} strokeWidth="2" />
    </svg>
  );
}
