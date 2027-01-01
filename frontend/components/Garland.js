const MARIGOLD = { id: 'marigold', outer: '#F0A400', inner: '#FFCB3D' };
const PINK = { id: 'pink', outer: '#BF2470', inner: '#E8559A' };
const RED = { id: 'red', outer: '#AE1526', inner: '#DB3B45' };

const RINGS = [
  { petals: 11, distance: 10, size: 3.9, turn: 0, colour: 'outer' },
  { petals: 7, distance: 5, size: 3.4, turn: 0.4, colour: 'inner' },
];

function FlowerShape({ flower }) {
  return (
    <>
      <circle cx="15" cy="15" r="11" fill={flower.outer} />
      {RINGS.flatMap(({ petals, distance, size, turn, colour }) =>
        Array.from({ length: petals }, (_, i) => {
          const angle = (i / petals) * 2 * Math.PI + turn;
          return (
            <circle
              key={`${colour}-${i}`}
              cx={(15 + distance * Math.cos(angle)).toFixed(2)}
              cy={(15 + distance * Math.sin(angle)).toFixed(2)}
              r={size}
              fill={flower[colour]}
            />
          );
        }),
      )}
      <circle cx="15" cy="15" r="2.6" fill={flower.outer} />
    </>
  );
}

/** The flowers every Garland refers to. Render once per page. */
export function FlowerDefs() {
  return (
    <svg className="flower-defs" width="0" height="0" aria-hidden="true">
      {[MARIGOLD, PINK, RED].map((flower) => (
        <symbol key={flower.id} id={`flower-${flower.id}`} viewBox="0 0 30 30">
          <FlowerShape flower={flower} />
        </symbol>
      ))}
    </svg>
  );
}

/** One flower per month, marigold alternating with pink or red. Hidden from screen readers because the dates say it. */
export function Garland({ months, index }) {
  const second = index % 2 ? RED : PINK;
  return (
    <div className="garland" aria-hidden="true">
      {Array.from({ length: months }, (_, i) => (
        <svg key={i} viewBox="0 0 30 30">
          <use href={`#flower-${(i % 2 ? second : MARIGOLD).id}`} />
        </svg>
      ))}
    </div>
  );
}
