import { site } from "@/content/site";
import { OrnamentalDivider } from "./songket/OrnamentalDivider";
import { ScrollReveal } from "./ScrollReveal";
import { BungaTabur } from "./songket/BungaTabur";

export function ConferenceIntroduction() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="relative w-full overflow-hidden py-24 sm:py-32 md:py-40"
    >
      {/* Faint tonal tabur in this section — lightly ambient */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06] animate-songket-breath"
        style={{ animationDelay: "-3s" }}
      >
        <BungaTabur
          id="intro-tabur"
          tileSize={104}
          strokeOpacity={0.9}
          fillOpacity={0.3}
        />
      </div>

      <div className="mx-auto max-w-[720px] px-6 text-center sm:px-10">
        <ScrollReveal direction="down" delay={0}>
          <p
            className="font-mono text-[0.68rem] uppercase text-royal-gold/90 sm:text-[0.72rem]"
            style={{ letterSpacing: "0.38em" }}
          >
            {site.conference.shortName}
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={120}>
          <h2
            id="intro-heading"
            className="mt-6 font-display text-heritage-ivory"
            style={{
              fontSize: "clamp(1.9rem, 4vw, 3rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.005em",
            }}
          >
            {site.introduction.heading}
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="zoom" delay={260}>
          <div className="mt-8 flex justify-center">
            <OrnamentalDivider width={180} opacity={0.6} />
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={380}>
          <p
            className="mt-8 font-body text-heritage-ivory/85"
            style={{
              fontSize: "clamp(1rem, 1.25vw, 1.125rem)",
              lineHeight: 1.75,
              letterSpacing: "0.005em",
            }}
          >
            {site.introduction.body}
          </p>
        </ScrollReveal>

        <ScrollReveal direction="fade" delay={560}>
          <p
            className="mt-10 font-ceremonial italic text-royal-gold/90"
            style={{
              fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
              letterSpacing: "0.02em",
            }}
          >
            {site.introduction.closing}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
