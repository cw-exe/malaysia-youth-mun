/**
 * OrnamentalDivider — fine gold rule with a central diamond ornament.
 *
 * Used between the headline and tagline/dates in the hero and to
 * punctuate the editorial introduction.
 */

type Props = {
  className?: string;
  width?: number | string;
  colour?: string;
  opacity?: number;
  ariaHidden?: boolean;
};

export function OrnamentalDivider({
  className,
  width = 220,
  colour = "#EBC16A",
  opacity = 0.85,
  ariaHidden = true,
}: Props) {
  const w = typeof width === "number" ? width : 220;
  const cx = w / 2;
  return (
    <svg
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
      width={width}
      height="14"
      viewBox={`0 0 ${w} 14`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <line
        x1="0"
        y1="7"
        x2={cx - 14}
        y2="7"
        stroke={colour}
        strokeOpacity={opacity}
        strokeWidth="0.75"
      />
      <line
        x1={cx + 14}
        y1="7"
        x2={w}
        y2="7"
        stroke={colour}
        strokeOpacity={opacity}
        strokeWidth="0.75"
      />
      {/* Diamond centre */}
      <path
        d={`M ${cx} 2 L ${cx + 6} 7 L ${cx} 12 L ${cx - 6} 7 Z`}
        fill={colour}
        fillOpacity={opacity * 0.95}
      />
      <circle
        cx={cx - 10}
        cy="7"
        r="1.3"
        fill={colour}
        fillOpacity={opacity * 0.9}
      />
      <circle
        cx={cx + 10}
        cy="7"
        r="1.3"
        fill={colour}
        fillOpacity={opacity * 0.9}
      />
    </svg>
  );
}
