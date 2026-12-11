import { site } from "@/content/site";
import { BrandEmblem } from "./BrandEmblem";
import { OrnamentalDivider } from "./songket/OrnamentalDivider";
import { BungaPecahLapan } from "./songket/BungaPecahLapan";
import { BungaTabur } from "./songket/BungaTabur";

export function ComingSoonHero() {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative flex w-full items-start justify-center overflow-hidden pt-6 sm:pt-10 md:pt-14"
    >
      {/* Tonal tabur field — low intensity behind the composition */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.16] animate-songket-breath"
      >
        <BungaTabur id="hero-tabur" tileSize={84} strokeOpacity={0.9} fillOpacity={0.4} />
      </div>

      {/* Small Bunga Pecah Lapan near the emblem — rotation is visible at
         this size because it's self-contained and clearly off-centre. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[18%] -z-10 -translate-x-1/2 -translate-y-1/2 opacity-[0.55]"
      >
        <div className="ambient-rotate-fast">
          <BungaPecahLapan size={200} strokeOpacity={1} fillOpacity={0.2} />
        </div>
      </div>

      {/* Dashed orbital ring with a single prominent gold ornament.
         Asymmetric accent makes rotation unmistakable. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[55%] -z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="ambient-rotate-orbit">
          <svg
            width="640"
            height="640"
            viewBox="0 0 640 640"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="320"
              cy="320"
              r="316"
              fill="none"
              stroke="#EBC16A"
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeDasharray="2 12"
            />
            {/* Prominent single gold ornament at 12 o'clock — orbits with the ring */}
            <g>
              <circle cx="320" cy="4" r="7" fill="#EBC16A" />
              <circle
                cx="320"
                cy="4"
                r="14"
                fill="none"
                stroke="#EBC16A"
                strokeOpacity="0.55"
                strokeWidth="1"
              />
              <circle
                cx="320"
                cy="4"
                r="22"
                fill="none"
                stroke="#EBC16A"
                strokeOpacity="0.25"
                strokeWidth="0.8"
              />
            </g>
            {/* Secondary companion at 135° */}
            <g transform="rotate(135 320 320)">
              <circle cx="320" cy="4" r="3.5" fill="#EBC16A" fillOpacity="0.85" />
            </g>
            {/* Tertiary at 240° */}
            <g transform="rotate(240 320 320)">
              <circle cx="320" cy="4" r="2.5" fill="#EBC16A" fillOpacity="0.7" />
            </g>
          </svg>
        </div>
      </div>

      {/* Outer counter-rotating ring with its own singular ornament */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[55%] -z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="ambient-rotate-orbit-reverse">
          <svg
            width="900"
            height="900"
            viewBox="0 0 900 900"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="450"
              cy="450"
              r="446"
              fill="none"
              stroke="#EBC16A"
              strokeOpacity="0.2"
              strokeWidth="0.8"
              strokeDasharray="1 18"
            />
            <g transform="rotate(72 450 450)">
              <circle cx="450" cy="4" r="5" fill="#EBC16A" />
              <circle
                cx="450"
                cy="4"
                r="11"
                fill="none"
                stroke="#EBC16A"
                strokeOpacity="0.45"
                strokeWidth="0.9"
              />
            </g>
            <g transform="rotate(200 450 450)">
              <circle cx="450" cy="4" r="2.5" fill="#EBC16A" fillOpacity="0.7" />
            </g>
          </svg>
        </div>
      </div>

      {/* Bunga Pecah Lapan — large edge ornaments, partially cropped.
         Both ornaments rotate at a pace where motion is clearly perceptible. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[260px] top-1/2 hidden -translate-y-1/2 opacity-[0.55] md:block"
      >
        <div className="ambient-rotate-fast">
          <BungaPecahLapan size={680} strokeOpacity={0.85} fillOpacity={0.12} />
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[260px] top-1/2 hidden -translate-y-1/2 opacity-[0.55] md:block"
      >
        <div className="ambient-rotate-orbit-reverse">
          <BungaPecahLapan size={680} strokeOpacity={0.85} fillOpacity={0.12} />
        </div>
      </div>

      {/* Soft gold light that drifts horizontally — ambient ceremonial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full ambient-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(235, 193, 106, 0.22) 0%, rgba(235, 193, 106, 0.08) 35%, rgba(8, 26, 52, 0) 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Subtle gold corner accents */}
      <CornerAccent position="tl" />
      <CornerAccent position="tr" />
      <CornerAccent position="bl" />
      <CornerAccent position="br" />

      {/* Ambient gold twinkles — now with soft glow */}
      <Twinkle className="left-[16%] top-[20%]" delay={0} />
      <Twinkle className="right-[18%] top-[28%]" delay={1200} />
      <Twinkle className="left-[12%] bottom-[24%]" delay={2200} />
      <Twinkle className="right-[14%] bottom-[20%]" delay={600} />
      <Twinkle className="left-[32%] top-[38%]" delay={1800} />
      <Twinkle className="right-[30%] bottom-[36%]" delay={900} />

      <div className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col items-center px-6 pb-20 pt-6 text-center sm:px-10 sm:pb-24 sm:pt-8 md:pb-28 md:pt-10">
        <div
          className="animate-rise-in"
          style={{ animationDelay: "280ms" }}
        >
          <div className="ambient-float">
            <BrandEmblem
              size={148}
              priority
              className="mx-auto h-auto w-[104px] sm:w-[132px] md:w-[148px]"
              alt={`${site.conference.name} emblem`}
            />
          </div>
        </div>

        <p
          className="mt-8 max-w-full font-mono text-[0.62rem] uppercase text-royal-gold/90 sm:text-[0.72rem] md:text-[0.78rem] animate-rise-in"
          style={{
            letterSpacing: "clamp(0.18em, 0.9vw, 0.38em)",
            animationDelay: "420ms",
          }}
        >
          {site.announcement.eyebrow}
        </p>

        <h1
          id="hero-headline"
          className="mt-8 max-w-full font-display text-heritage-ivory animate-rise-in"
          style={{
            fontSize: "clamp(2.25rem, 10.5vw, 9rem)",
            lineHeight: 1.02,
            letterSpacing: "-0.015em",
            animationDelay: "560ms",
          }}
        >
          {site.announcement.headline}
        </h1>

        <p
          className="mt-6 font-ceremonial italic text-heritage-ivory/85 animate-rise-in"
          style={{
            fontSize: "clamp(1.15rem, 2.2vw, 1.55rem)",
            letterSpacing: "0.01em",
            animationDelay: "720ms",
          }}
        >
          {site.announcement.tagline}
        </p>

        <div
          className="mt-10 animate-fade-in"
          style={{ animationDelay: "880ms", animationDuration: "900ms" }}
        >
          <OrnamentalDivider width={240} opacity={0.85} />
        </div>

        <p
          className="mt-8 font-display text-royal-gold animate-rise-in"
          style={{
            fontSize: "clamp(1.1rem, 2.4vw, 1.75rem)",
            letterSpacing: "clamp(0.14em, 1vw, 0.28em)",
            animationDelay: "980ms",
          }}
        >
          {site.period.label}
        </p>

        <p
          className="mt-3 font-mono text-[0.6rem] uppercase text-heritage-ivory/55 sm:text-[0.7rem] md:text-[0.72rem] animate-fade-in"
          style={{
            letterSpacing: "clamp(0.14em, 0.8vw, 0.3em)",
            animationDelay: "1120ms",
            animationDuration: "900ms",
          }}
        >
          {site.period.qualifier}
        </p>

        {/* Venue — enlarged and given its own ceremonial moment */}
        <div
          aria-hidden
          className="mt-14 h-px w-12 bg-royal-gold/40 animate-fade-in"
          style={{ animationDelay: "1280ms", animationDuration: "900ms" }}
        />

        <p
          className="mt-7 font-mono text-[0.6rem] uppercase text-royal-gold/90 sm:text-[0.66rem] animate-fade-in"
          style={{
            letterSpacing: "clamp(0.22em, 1vw, 0.4em)",
            animationDelay: "1340ms",
            animationDuration: "900ms",
          }}
        >
          Hosted at
        </p>

        <p
          className="mt-4 font-display text-heritage-ivory animate-rise-in"
          style={{
            fontSize: "clamp(1.5rem, 3.4vw, 2.5rem)",
            lineHeight: 1.1,
            letterSpacing: "0.005em",
            animationDelay: "1420ms",
          }}
        >
          {site.venue.label}
        </p>

        <p
          className="mt-3 font-ceremonial italic text-royal-gold/95 animate-rise-in"
          style={{
            fontSize: "clamp(1.05rem, 1.8vw, 1.35rem)",
            letterSpacing: "0.02em",
            animationDelay: "1520ms",
          }}
        >
          {site.venue.locality}
        </p>
      </div>
    </section>
  );
}

function CornerAccent({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const base =
    "pointer-events-none absolute h-[42px] w-[42px] sm:h-[56px] sm:w-[56px] opacity-70 animate-fade-in";
  const map: Record<typeof position, string> = {
    tl: "top-6 left-6 sm:top-10 sm:left-10 border-l border-t border-royal-gold/55",
    tr: "top-6 right-6 sm:top-10 sm:right-10 border-r border-t border-royal-gold/55",
    bl: "bottom-6 left-6 sm:bottom-10 sm:left-10 border-l border-b border-royal-gold/55",
    br: "bottom-6 right-6 sm:bottom-10 sm:right-10 border-r border-b border-royal-gold/55",
  };
  return (
    <span
      aria-hidden
      className={`${base} ${map[position]}`}
      style={{ animationDelay: "1240ms", animationDuration: "1200ms" }}
    />
  );
}

function Twinkle({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute hidden h-[5px] w-[5px] rounded-full bg-royal-gold ambient-twinkle sm:inline-block ${className ?? ""}`}
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}
