import { site } from "@/content/site";
import { PucukRebung } from "./songket/PucukRebung";
import { ScrollReveal } from "./ScrollReveal";

export function SiteFooter() {
  return (
    <footer className="relative mt-8 w-full">
      <ScrollReveal direction="fade" delay={0}>
        <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 md:px-16">
          <PucukRebung
            className="h-[36px] w-full opacity-70 sm:h-[44px]"
            height={44}
            width={1440}
            triangleWidth={36}
            strokeOpacity={0.7}
          />
        </div>
      </ScrollReveal>

      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-4 px-6 pb-6 pt-10 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left md:px-16">
        <ScrollReveal direction="right" delay={120}>
          <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 sm:justify-start">
            <span
              className="font-display text-[1rem] uppercase text-royal-gold"
              style={{ letterSpacing: "0.26em" }}
            >
              {site.conference.shortName}
            </span>
            <span
              className="font-mono text-[0.62rem] uppercase text-heritage-ivory/55 sm:text-[0.68rem]"
              style={{ letterSpacing: "clamp(0.18em, 0.8vw, 0.28em)" }}
            >
              {site.conference.name}
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="left" delay={220}>
          <p
            className="font-mono text-[0.6rem] uppercase text-heritage-ivory/50 sm:text-[0.66rem]"
            style={{ letterSpacing: "clamp(0.18em, 0.8vw, 0.28em)" }}
          >
            © {site.footer.copyrightYear} {site.conference.name}
          </p>
        </ScrollReveal>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pb-12 sm:px-10 md:px-16">
        <ScrollReveal direction="up" delay={320}>
          <div className="flex flex-col items-center gap-1 text-center">
            <p
              className="font-mono text-[0.58rem] uppercase text-heritage-ivory/55 sm:text-[0.64rem]"
              style={{ letterSpacing: "clamp(0.18em, 0.8vw, 0.3em)" }}
            >
              {site.curator.prefix}{" "}
              <span className="text-royal-gold/90">{site.curator.name}</span>
            </p>
            <p className="font-body text-[0.68rem] text-heritage-ivory/40 sm:text-[0.72rem]">
              {site.curator.societyNote}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
