/**
 * Pucuk Rebung — bamboo-shoot triangle border.
 *
 * Rendered as a horizontal band. Each triangle is interlocked with
 * fine inner lines echoing traditional songket weave counting lines.
 */

type Props = {
  className?: string;
  height?: number;
  width?: number;
  triangleWidth?: number;
  colour?: string;
  strokeOpacity?: number;
  flip?: boolean;
  ariaHidden?: boolean;
};

export function PucukRebung({
  className,
  height = 44,
  width = 1440,
  triangleWidth = 40,
  colour = "#EBC16A",
  strokeOpacity = 0.75,
  flip = false,
  ariaHidden = true,
}: Props) {
  const count = Math.ceil(width / triangleWidth) + 1;
  const h = height - 4;
  const baseY = flip ? 2 : height - 2;
  const peakY = flip ? h + 2 : 2;
  const innerPeakY = flip ? h * 0.62 + 2 : height - h * 0.62 - 2;
  const innerPeakY2 = flip ? h * 0.3 + 2 : height - h * 0.3 - 2;

  const triangles = Array.from({ length: count }, (_, i) => {
    const x1 = i * triangleWidth;
    const x2 = x1 + triangleWidth;
    const cx = x1 + triangleWidth / 2;
    return (
      <g key={i}>
        <polygon
          points={`${x1},${baseY} ${cx},${peakY} ${x2},${baseY}`}
          fill="none"
          stroke={colour}
          strokeOpacity={strokeOpacity}
          strokeWidth="0.8"
        />
        <polygon
          points={`${x1 + triangleWidth * 0.18},${baseY} ${cx},${innerPeakY} ${x2 - triangleWidth * 0.18},${baseY}`}
          fill="none"
          stroke={colour}
          strokeOpacity={strokeOpacity * 0.7}
          strokeWidth="0.6"
        />
        <polygon
          points={`${x1 + triangleWidth * 0.33},${baseY} ${cx},${innerPeakY2} ${x2 - triangleWidth * 0.33},${baseY}`}
          fill={colour}
          fillOpacity={strokeOpacity * 0.18}
          stroke={colour}
          strokeOpacity={strokeOpacity * 0.55}
          strokeWidth="0.5"
        />
        <circle cx={cx} cy={flip ? height - 2 : 2} r="1" fill={colour} fillOpacity={strokeOpacity} />
      </g>
    );
  });

  return (
    <svg
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Horizontal baseline threads — the weave grounding line */}
      <line
        x1="0"
        y1={flip ? 1.25 : height - 1.25}
        x2={width}
        y2={flip ? 1.25 : height - 1.25}
        stroke={colour}
        strokeOpacity={strokeOpacity * 0.8}
        strokeWidth="0.6"
      />
      <line
        x1="0"
        y1={flip ? 3 : height - 3}
        x2={width}
        y2={flip ? 3 : height - 3}
        stroke={colour}
        strokeOpacity={strokeOpacity * 0.35}
        strokeWidth="0.4"
      />
      {triangles}
    </svg>
  );
}
