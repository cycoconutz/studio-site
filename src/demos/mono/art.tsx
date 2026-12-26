import type { ReactNode } from 'react';
import type { ProjectArtKey } from './data';

const PAPER = '#FAFAF7';
const INK = '#111111';
const COBALT = '#1F3BFF';
const DISPLAY = "'Space Grotesk', 'Helvetica Neue', Arial, sans-serif";

function Frame() {
  return <rect x="1" y="1" width="398" height="278" fill="none" stroke={INK} strokeWidth="2" />;
}

const leafCells = [
  { x: 66, y: 52, r: 0, fill: INK },
  { x: 138, y: 52, r: 90, fill: INK },
  { x: 210, y: 52, r: 180, fill: COBALT },
  { x: 66, y: 138, r: 180, fill: INK },
  { x: 138, y: 138, r: 270, fill: COBALT },
  { x: 210, y: 138, r: 0, fill: INK },
];

const art: Record<ProjectArtKey, ReactNode> = {
  botanics: (
    <>
      <rect width="400" height="280" fill={PAPER} />
      <circle cx="318" cy="76" r="70" fill={COBALT} />
      <g stroke={INK} strokeWidth="1.2" opacity="0.3">
        <path d="M24 96 H250 M24 182 H250 M102 24 V252 M174 24 V252" />
      </g>
      {leafCells.map((cell) => (
        <g key={`${cell.x}-${cell.y}`} transform={`translate(${cell.x} ${cell.y}) rotate(${cell.r})`}>
          <path
            d="M0 -24 C18 -10 18 14 0 26 C-18 14 -18 -10 0 -24 Z"
            fill={cell.fill}
          />
          <path d="M0 -18 V20" stroke={PAPER} strokeWidth="1.6" />
        </g>
      ))}
      <rect x="262" y="158" width="112" height="96" fill={INK} />
      <text
        x="318"
        y="220"
        textAnchor="middle"
        fontFamily={DISPLAY}
        fontWeight="700"
        fontSize="42"
        letterSpacing="-2"
        fill={PAPER}
      >
        HB
      </text>
      <path d="M274 172 H362" stroke={COBALT} strokeWidth="4" />
      <Frame />
    </>
  ),
  northline: (
    <>
      <rect width="400" height="280" fill={INK} />
      <rect x="64" y="30" width="272" height="224" fill={PAPER} />
      <text
        x="86"
        y="72"
        fontFamily={DISPLAY}
        fontWeight="700"
        fontSize="27"
        letterSpacing="-1"
        fill={INK}
      >
        NORTHLINE
      </text>
      <text
        x="86"
        y="90"
        fontFamily={DISPLAY}
        fontWeight="500"
        fontSize="8"
        letterSpacing="2"
        fill={INK}
      >
        A JOURNAL OF NORTHERN ARCHITECTURE
      </text>
      <rect x="86" y="102" width="124" height="82" fill={COBALT} />
      <path d="M86 166 L124 132 L152 158 L176 140 L210 172 V184 H86 Z" fill={INK} />
      <g fill={INK}>
        <rect x="226" y="102" width="90" height="7" />
        <rect x="226" y="118" width="70" height="4" />
        <rect x="226" y="130" width="86" height="4" />
        <rect x="226" y="142" width="58" height="4" />
        <rect x="226" y="154" width="80" height="4" />
        <rect x="226" y="166" width="64" height="4" />
        <rect x="226" y="178" width="74" height="4" />
      </g>
      <path d="M86 200 H316" stroke={INK} strokeWidth="1.5" />
      <g fill={INK} opacity="0.65">
        <rect x="86" y="212" width="66" height="4" />
        <rect x="86" y="224" width="66" height="4" />
        <rect x="86" y="236" width="46" height="4" />
        <rect x="168" y="212" width="66" height="4" />
        <rect x="168" y="224" width="50" height="4" />
        <rect x="168" y="236" width="62" height="4" />
        <rect x="250" y="212" width="66" height="4" />
        <rect x="250" y="224" width="58" height="4" />
      </g>
      <Frame />
    </>
  ),
  forma: (
    <>
      <rect width="400" height="280" fill={PAPER} />
      <circle cx="122" cy="140" r="86" fill={COBALT} />
      <circle cx="122" cy="140" r="62" fill="none" stroke={INK} strokeWidth="1.5" />
      <circle cx="122" cy="140" r="38" fill="none" stroke={INK} strokeWidth="1.5" />
      <circle cx="122" cy="140" r="11" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      <path d="M122 54 A86 86 0 0 1 208 140" fill="none" stroke={INK} strokeWidth="4" />
      <text
        x="242"
        y="64"
        fontFamily={DISPLAY}
        fontWeight="700"
        fontSize="34"
        letterSpacing="-1.5"
        fill={INK}
      >
        FORMA
      </text>
      <text x="244" y="82" fontFamily={DISPLAY} fontWeight="500" fontSize="9" letterSpacing="2" fill={INK}>
        SOUND / CATALOGUE 001-030
      </text>
      <g stroke={INK} strokeWidth="3">
        {[18, 34, 52, 28, 44, 64, 36, 22, 50, 70, 42, 26, 56, 38, 20].map((height, index) => (
          <path key={index} d={`M${244 + index * 9} ${226 - height / 2} V${226 + height / 2}`} />
        ))}
      </g>
      <path d="M242 244 H370" stroke={INK} strokeWidth="1.5" />
      <circle cx="352" cy="112" r="12" fill={INK} />
      <circle cx="352" cy="112" r="4" fill={PAPER} />
      <Frame />
    </>
  ),
  kestrel: (
    <>
      <rect width="400" height="280" fill={PAPER} />
      <circle cx="272" cy="132" r="104" fill={INK} />
      <path
        d="M176 160 Q238 54 352 88 L296 124 L334 130 Q274 204 176 160 Z"
        fill={COBALT}
      />
      <path d="M206 152 Q256 104 326 104" fill="none" stroke={PAPER} strokeWidth="2" />
      <circle cx="272" cy="132" r="72" fill="none" stroke={PAPER} strokeWidth="1.5" opacity="0.45" />
      <text
        x="28"
        y="212"
        fontFamily={DISPLAY}
        fontWeight="700"
        fontSize="42"
        letterSpacing="-2"
        fill={INK}
      >
        KESTREL
      </text>
      <text x="30" y="232" fontFamily={DISPLAY} fontWeight="500" fontSize="9" letterSpacing="2.4" fill={INK}>
        COFFEE ROASTERS
      </text>
      <rect x="30" y="248" width="60" height="6" fill={COBALT} />
      <Frame />
    </>
  ),
  tideline: (
    <>
      <rect width="400" height="280" fill={PAPER} />
      <circle cx="296" cy="86" r="52" fill={COBALT} />
      <path d="M0 148 Q100 128 200 148 T400 148 V280 H0 Z" fill={INK} />
      <path d="M0 176 Q100 154 200 176 T400 176" fill="none" stroke={PAPER} strokeWidth="2" opacity="0.55" />
      <path d="M0 204 Q100 182 200 204 T400 204" fill="none" stroke={PAPER} strokeWidth="1.5" opacity="0.35" />
      <path d="M0 232 Q100 210 200 232 T400 232" fill="none" stroke={PAPER} strokeWidth="1.5" opacity="0.2" />
      <text
        x="28"
        y="58"
        fontFamily={DISPLAY}
        fontWeight="700"
        fontSize="38"
        letterSpacing="-1.6"
        fill={INK}
      >
        TIDELINE
      </text>
      <text x="30" y="78" fontFamily={DISPLAY} fontWeight="500" fontSize="9" letterSpacing="2.4" fill={INK}>
        MUSEUM / WINTER EXHIBITION
      </text>
      <path d="M28 96 H160" stroke={INK} strokeWidth="1.5" />
      <circle cx="336" cy="222" r="4" fill={COBALT} />
      <Frame />
    </>
  ),
  ledger: (
    <>
      <rect width="400" height="280" fill={PAPER} />
      <path d="M24 24 H376 V256 H24 Z" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M200 24 V256 M24 118 H376 M24 194 H376" stroke={INK} strokeWidth="1.5" />
      <circle cx="112" cy="72" r="30" fill={COBALT} />
      <path d="M92 72 H132 M112 52 V92" stroke={PAPER} strokeWidth="3" />
      <g fill={INK}>
        <rect x="232" y="46" width="112" height="12" />
        <rect x="232" y="68" width="78" height="12" />
        <rect x="232" y="90" width="96" height="12" />
      </g>
      <path d="M176 132 V184 M160 148 H192 M162 164 H190" stroke={INK} strokeWidth="2.5" />
      <text x="52" y="148" fontFamily={DISPLAY} fontWeight="700" fontSize="17" fill={INK}>
        No. 07
      </text>
      <text x="52" y="170" fontFamily={DISPLAY} fontWeight="500" fontSize="8" letterSpacing="1.8" fill={INK}>
        SMALL THINGS
      </text>
      <rect x="232" y="130" width="44" height="44" fill={INK} />
      <rect x="292" y="130" width="44" height="44" fill="none" stroke={INK} strokeWidth="2" />
      <circle cx="314" cy="152" r="12" fill={COBALT} />
      <rect x="52" y="212" width="112" height="6" fill={INK} />
      <rect x="52" y="228" width="84" height="6" fill={INK} opacity="0.6" />
      <rect x="232" y="214" width="112" height="30" fill={INK} />
      <path d="M244 229 H332" stroke={PAPER} strokeWidth="2" strokeDasharray="5 5" />
      <Frame />
    </>
  ),
};

export function ProjectArt({ kind }: { kind: ProjectArtKey }) {
  return (
    <svg
      className="mono-art"
      viewBox="0 0 400 280"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {art[kind]}
    </svg>
  );
}

export function StatementArt() {
  return (
    <svg className="mono-statement-art" viewBox="0 0 360 420" aria-hidden="true" focusable="false">
      <rect width="360" height="420" fill={INK} />
      <circle cx="268" cy="112" r="86" fill={COBALT} />
      <g stroke={PAPER} strokeWidth="1" opacity="0.35">
        <path d="M28 30 H332 M28 390 H332 M30 28 V392 M330 28 V392" />
      </g>
      <text
        x="30"
        y="262"
        fontFamily={DISPLAY}
        fontWeight="700"
        fontSize="176"
        letterSpacing="-12"
        fill={PAPER}
      >
        Aa
      </text>
      <path d="M32 292 H328" stroke={PAPER} strokeWidth="1.5" />
      <text x="32" y="322" fontFamily={DISPLAY} fontWeight="600" fontSize="13" letterSpacing="2.6" fill={PAPER}>
        MONO / TYPE STUDY
      </text>
      <text x="32" y="346" fontFamily={DISPLAY} fontWeight="500" fontSize="11" letterSpacing="1.6" fill={PAPER}>
        SPACE GROTESK 700 + NEWSREADER
      </text>
      <rect x="32" y="368" width="64" height="7" fill={COBALT} />
      <path d="M120 371.5 H328" stroke={PAPER} strokeWidth="1" opacity="0.45" />
    </svg>
  );
}
