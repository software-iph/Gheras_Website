/**
 * The twelve GHERAS field tiles (Brand Guidelines 2.0 — 06 Visual system). Each is a field seen from
 * above, drawn on a 100 × 100 square in the brand palette. Rules: always square and touching (no gaps,
 * no outlines), rotate in 90° steps only (never the grain or the grove), never repeat a motif side by side.
 */

const C = {
  deep: '#1F2A1C', grove: '#3F5A2A', leaf: '#8A9A4B', gold: '#C99A3B', wheat: '#E8D3A0',
  sand: '#EFE7D6', linen: '#FAF8F2', soil: '#9A5B3A', aquifer: '#2F6F73',
};

export type TileKind =
  | 'pivot' | 'sown' | 'furrows' | 'grove' | 'corner' | 'sun' | 'grain' | 'leaf' | 'olive' | 'rings' | 'contour' | 'water';

/** Tiles whose motif has a natural "up" and must not be rotated. */
const FIXED: TileKind[] = ['grain', 'grove', 'olive', 'sun'];

/** Warm = the wheat end of the journey (today); cool = the olive end (tomorrow). */
type Tone = 'warm' | 'cool';

function body(kind: TileKind, tone: Tone) {
  const warm = tone === 'warm';
  switch (kind) {
    case 'pivot': // centre-pivot field: concentric rings with a harvested wedge
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.wheat : C.sand} />
          <circle cx="50" cy="50" r="44" fill={warm ? C.gold : C.grove} />
          {[36, 28, 20, 12].map((r) => <circle key={r} cx="50" cy="50" r={r} fill="none" stroke={C.linen} strokeOpacity=".55" strokeWidth="1.6" />)}
          <path d="M50 50 L50 6 A44 44 0 0 1 88.1 28 Z" fill={warm ? C.wheat : C.leaf} />
          <circle cx="50" cy="50" r="3" fill={C.linen} />
        </>
      );
    case 'sown': // diagonal sown rows
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.wheat : C.leaf} />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${-40 + i * 18} 100 L${20 + i * 18} 0`} stroke={warm ? C.gold : C.grove} strokeWidth="6" />
          ))}
        </>
      );
    case 'furrows': // horizontal ploughed lines
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.sand : C.leaf} />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x="0" y={6 + i * 12} width="100" height="5" rx="2.5" fill={i % 3 === 1 ? (warm ? C.grove : C.deep) : (warm ? C.gold : C.wheat)} />
          ))}
        </>
      );
    case 'grove': // orchard seen from above
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.gold : C.grove} />
          {Array.from({ length: 16 }, (_, i) => {
            const x = 14 + (i % 4) * 24, y = 14 + Math.floor(i / 4) * 24;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="8" fill={warm ? C.wheat : C.leaf} />
                <circle cx={x + 2.5} cy={y - 2.5} r="2.4" fill={C.linen} fillOpacity=".8" />
              </g>
            );
          })}
        </>
      );
    case 'corner': // pivot seen from its corner
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.wheat : C.grove} />
          {[96, 80, 64, 48, 32].map((r, i) => (
            <path key={r} d={`M0 ${100 - r} A${r} ${r} 0 0 1 ${r} 100 L0 100 Z`} fill={i % 2 ? (warm ? C.wheat : C.grove) : (warm ? C.gold : C.leaf)} />
          ))}
          <path d="M0 84 A16 16 0 0 1 16 100 L0 100 Z" fill={warm ? C.soil : C.wheat} />
        </>
      );
    case 'sun': // rising sun over the rows
      return (
        <>
          <rect width="100" height="100" fill={C.wheat} />
          <path d="M8 52 A42 42 0 0 1 92 52 Z" fill={C.gold} />
          <path d="M22 52 A28 28 0 0 1 78 52 Z" fill={C.wheat} />
          <path d="M36 52 A14 14 0 0 1 64 52 Z" fill={warm ? C.deep : C.grove} />
          {[56, 66, 76, 86, 96].map((y) => <rect key={y} x="0" y={y} width="100" height="5" fill={C.gold} />)}
        </>
      );
    case 'grain': // four grains around a seed
      return (
        <>
          <rect width="100" height="100" fill={C.sand} />
          {[0, 90, 180, 270].map((a, i) => (
            <path key={a} transform={`rotate(${a + 45} 50 50)`} d="M50 46 C42 34 42 18 50 8 C58 18 58 34 50 46 Z"
              fill={i % 2 ? C.gold : (warm ? C.soil : C.grove)} />
          ))}
          <circle cx="50" cy="50" r="5" fill={C.gold} />
        </>
      );
    case 'leaf': // olive leaf split in two tones
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.gold : C.grove} />
          <path d="M10 90 C14 44 44 14 90 10 C86 56 56 86 10 90 Z" fill={warm ? C.linen : C.gold} />
          <path d="M10 90 C14 44 44 14 90 10 Z" fill={warm ? C.grove : C.linen} fillOpacity={warm ? 1 : 0.92} />
        </>
      );
    case 'olive': // two olives on a stem
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.wheat : C.sand} />
          <path d="M44 34 C46 22 52 14 62 10 M62 10 C68 16 70 24 70 32" fill="none" stroke={C.grove} strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="38" cy="62" rx="17" ry="23" transform="rotate(-18 38 62)" fill={C.grove} />
          <ellipse cx="66" cy="54" rx="16" ry="21" transform="rotate(14 66 54)" fill={C.leaf} />
          <ellipse cx="33" cy="54" rx="3" ry="6" transform="rotate(-18 33 54)" fill={C.linen} fillOpacity=".55" />
        </>
      );
    case 'rings': // growth rings from a corner
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.wheat : C.grove} />
          {[100, 84, 68, 52, 36].map((r, i) => (
            <path key={r} d={`M0 ${100 - r} A${r} ${r} 0 0 1 ${r} 100`} fill="none"
              stroke={i === 4 ? C.gold : i % 2 ? (warm ? C.gold : C.deep) : (warm ? C.grove : C.leaf)} strokeWidth="9" />
          ))}
        </>
      );
    case 'contour': // land contours
      return (
        <>
          <rect width="100" height="100" fill={warm ? C.gold : C.grove} />
          {Array.from({ length: 8 }, (_, i) => {
            const y = 8 + i * 12;
            return <path key={i} d={`M0 ${y} C20 ${y - 8} 34 ${y + 8} 50 ${y} S80 ${y - 8} 100 ${y}`} fill="none"
              stroke={i === 5 ? C.wheat : (warm ? C.wheat : C.leaf)} strokeOpacity={i === 5 ? 1 : 0.75} strokeWidth={i === 5 ? 2.6 : 1.4} />;
          })}
        </>
      );
    case 'water': // irrigation water
      return (
        <>
          <rect width="100" height="100" fill={C.aquifer} />
          {[18, 42, 66, 90].map((y, row) => Array.from({ length: 5 }, (_, i) => (
            <path key={`${row}-${i}`} d={`M${i * 25 - 12.5 + (row % 2) * 12.5} ${y} a12.5 12.5 0 0 1 25 0`} fill="none"
              stroke={row === 2 ? C.gold : C.linen} strokeWidth="3.2" />
          )))}
        </>
      );
  }
}

export function FieldTile({ kind, tone = 'cool', rotate = 0, className }: { kind: TileKind; tone?: Tone; rotate?: 0 | 90 | 180 | 270; className?: string }) {
  const r = FIXED.includes(kind) ? 0 : rotate;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <g transform={r ? `rotate(${r} 50 50)` : undefined}>{body(kind, tone)}</g>
    </svg>
  );
}

/**
 * Journey order for the band: wheat → olive (today into tomorrow). No motif repeats side by side, even
 * when every other tile is hidden on small screens. In Arabic the row runs right-to-left by itself
 * (the band follows the page direction), so the journey still reads with the language.
 */
const BAND: [TileKind, Tone, 0 | 90 | 180 | 270][] = [
  ['sown', 'warm', 0], ['sun', 'warm', 0], ['grain', 'warm', 0], ['furrows', 'warm', 0], ['rings', 'warm', 90], ['sown', 'warm', 90],
  ['corner', 'warm', 0], ['sun', 'warm', 0], ['pivot', 'warm', 0], ['furrows', 'warm', 90], ['olive', 'warm', 0], ['grain', 'warm', 0],
  ['pivot', 'cool', 90], ['grove', 'cool', 0], ['leaf', 'cool', 0], ['olive', 'cool', 0], ['contour', 'cool', 0], ['corner', 'cool', 270],
  ['water', 'cool', 0], ['grove', 'cool', 0], ['rings', 'cool', 180], ['leaf', 'cool', 90], ['olive', 'cool', 0], ['contour', 'cool', 180],
];

/** The field band — the everyday signature at the foot of a hero or page section. */
export function FieldBand({ className = '' }: { className?: string }) {
  return (
    <div className={`field-band ${className}`} aria-hidden="true">
      {BAND.map(([kind, tone, rot], i) => <FieldTile key={i} kind={kind} tone={tone} rotate={rot} className="field-band__tile" />)}
    </div>
  );
}

/** Pivot rings, open at the top like the logo. Decorative; drawn in by the motion layer ([data-m=draw]). */
export function PivotRings({ rings = 8, gap = 34, className }: { rings?: number; gap?: number; className?: string }) {
  // Screen angles: -90° is straight up. Each ring runs from the left edge of the top gap, round the
  // bottom, to its right edge (counter-clockwise, large arc).
  const start = ((-90 - gap / 2) * Math.PI) / 180;
  const end = ((-90 + gap / 2) * Math.PI) / 180;
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" focusable="false">
      {Array.from({ length: rings }, (_, i) => {
        const r = 190 - i * 20;
        const p = (t: number) => `${(200 + r * Math.cos(t)).toFixed(2)} ${(200 + r * Math.sin(t)).toFixed(2)}`;
        return <path key={r} d={`M${p(start)} A${r} ${r} 0 1 0 ${p(end)}`} fill="none" stroke="currentColor" strokeWidth="1.2" />;
      })}
    </svg>
  );
}
