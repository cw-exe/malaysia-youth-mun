/**
 * Bunga Tabur — scattered geometric floral motif.
 *
 * A reusable <pattern> for tonal background fields. The motif is a
 * simplified 8-radial bloom with a centre stop, placed on a tidy grid
 * with offset rows — characteristic of songket's rhythmic repetition.
 */

type Props = {
  id: string;
  className?: string;
  tileSize?: number;
  strokeOpacity?: number;
  fillOpacity?: number;
  colour?: string;
  ariaHidden?: boolean;
};

export function BungaTabur({
  id,
  className,
  tileSize = 72,
  strokeOpacity = 0.55,
  fillOpacity = 0.22,
  colour = "#EBC16A",
  ariaHidden = true,
}: Props) {
  const r = tileSize / 2;
  return (
    <svg
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern
          id={id}
          x="0"
          y="0"
          width={tileSize}
          height={tileSize}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(0)"
        >
          {/* Four-pointed star petals from the centre */}
          <g transform={`translate(${r}, ${r})`}>
            <g stroke={colour} strokeOpacity={strokeOpacity} fill="none" strokeWidth="0.9">
              {[0, 45, 90, 135].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1={-r * 0.78}
                  x2="0"
                  y2={r * 0.78}
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>
            {/* Petal diamonds */}
            {[0, 90, 180, 270].map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <path
                  d={`M 0 ${-r * 0.5} L ${r * 0.14} ${-r * 0.28} L 0 ${-r * 0.06} L ${-r * 0.14} ${-r * 0.28} Z`}
                  fill={colour}
                  fillOpacity={fillOpacity}
                  stroke={colour}
                  strokeOpacity={strokeOpacity * 0.9}
                  strokeWidth="0.7"
                />
              </g>
            ))}
            {/* Diagonal petals (smaller) */}
            {[45, 135, 225, 315].map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <path
                  d={`M 0 ${-r * 0.42} L ${r * 0.09} ${-r * 0.24} L 0 ${-r * 0.08} L ${-r * 0.09} ${-r * 0.24} Z`}
                  fill={colour}
                  fillOpacity={fillOpacity * 0.6}
                  stroke={colour}
                  strokeOpacity={strokeOpacity * 0.6}
                  strokeWidth="0.5"
                />
              </g>
            ))}
            {/* Centre dot */}
            <circle r={1.6} fill={colour} fillOpacity={strokeOpacity} />
          </g>
          {/* Offset repeat marker on four corners for grid rhythm */}
          <g fill={colour} fillOpacity={strokeOpacity * 0.6}>
            <circle cx="0" cy="0" r="0.9" />
            <circle cx={tileSize} cy="0" r="0.9" />
            <circle cx="0" cy={tileSize} r="0.9" />
            <circle cx={tileSize} cy={tileSize} r="0.9" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
