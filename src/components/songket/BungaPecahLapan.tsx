/**
 * Bunga Pecah Lapan — eight-point floral geometry.
 *
 * A single ceremonial ornament, intended as a large edge composition
 * at the hero's left and right flanks. Built from an eight-fold radial
 * layout of petals, inner stars and fine concentric guidelines.
 */

type Props = {
  size?: number;
  colour?: string;
  strokeOpacity?: number;
  fillOpacity?: number;
  className?: string;
  ariaHidden?: boolean;
};

export function BungaPecahLapan({
  size = 520,
  colour = "#EBC16A",
  strokeOpacity = 0.7,
  fillOpacity = 0.14,
  className,
  ariaHidden = true,
}: Props) {
  const c = size / 2;
  const outerR = size * 0.46;
  const innerR = size * 0.28;
  const petalLen = size * 0.4;

  const petals = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * 360) / 8;
    return (
      <g key={i} transform={`rotate(${angle}, ${c}, ${c})`}>
        <path
          d={`
            M ${c} ${c - petalLen}
            Q ${c + size * 0.07} ${c - size * 0.22} ${c} ${c - size * 0.08}
            Q ${c - size * 0.07} ${c - size * 0.22} ${c} ${c - petalLen}
            Z
          `}
          fill={colour}
          fillOpacity={fillOpacity}
          stroke={colour}
          strokeOpacity={strokeOpacity}
          strokeWidth="1"
        />
        {/* Inner petal vein */}
        <line
          x1={c}
          y1={c - petalLen * 0.95}
          x2={c}
          y2={c - size * 0.1}
          stroke={colour}
          strokeOpacity={strokeOpacity * 0.65}
          strokeWidth="0.6"
        />
      </g>
    );
  });

  const minorPetals = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * 360) / 8 + 22.5;
    const r = size * 0.33;
    return (
      <g key={i} transform={`rotate(${angle}, ${c}, ${c})`}>
        <path
          d={`
            M ${c} ${c - r}
            L ${c + size * 0.03} ${c - size * 0.18}
            L ${c} ${c - size * 0.11}
            L ${c - size * 0.03} ${c - size * 0.18}
            Z
          `}
          fill={colour}
          fillOpacity={fillOpacity * 1.4}
          stroke={colour}
          strokeOpacity={strokeOpacity * 0.8}
          strokeWidth="0.6"
        />
      </g>
    );
  });

  // Fine guide lines — the woven count
  const guides = [0.08, 0.22, 0.36, 0.42, 0.46].map((f) => (
    <circle
      key={f}
      cx={c}
      cy={c}
      r={size * f}
      fill="none"
      stroke={colour}
      strokeOpacity={strokeOpacity * (f === 0.46 ? 0.5 : 0.22)}
      strokeWidth={f === 0.46 ? 0.7 : 0.4}
    />
  ));

  const spokes = Array.from({ length: 16 }, (_, i) => {
    const angle = (i * 360) / 16;
    return (
      <line
        key={i}
        x1={c}
        y1={c - outerR}
        x2={c}
        y2={c - innerR * 0.1}
        transform={`rotate(${angle}, ${c}, ${c})`}
        stroke={colour}
        strokeOpacity={strokeOpacity * 0.18}
        strokeWidth="0.4"
      />
    );
  });

  return (
    <svg
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {guides}
      {spokes}
      {petals}
      {minorPetals}
      {/* Centre bloom */}
      <circle cx={c} cy={c} r={size * 0.045} fill={colour} fillOpacity={strokeOpacity * 0.85} />
      <circle
        cx={c}
        cy={c}
        r={size * 0.08}
        fill="none"
        stroke={colour}
        strokeOpacity={strokeOpacity * 0.6}
        strokeWidth="0.6"
      />
    </svg>
  );
}
