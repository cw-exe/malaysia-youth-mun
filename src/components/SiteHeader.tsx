import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header
      className="relative z-20 w-full animate-fade-in"
      style={{ animationDelay: "120ms" }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8 md:px-16 md:pt-10">
        <div className="flex items-baseline gap-3">
          <span
            className="font-display text-[1.05rem] uppercase text-royal-gold sm:text-[1.15rem]"
            style={{ letterSpacing: "0.26em" }}
          >
            {site.conference.shortName}
          </span>
          <span
            aria-hidden
            className="hidden h-[1px] w-10 bg-royal-gold/40 sm:inline-block"
          />
          <span
            className="hidden font-mono text-[0.68rem] uppercase text-heritage-ivory/55 sm:inline-block"
            style={{ letterSpacing: "0.3em" }}
          >
            Malaysia Youth MUN Conference
          </span>
        </div>
        <div
          className="font-mono text-[0.62rem] uppercase text-heritage-ivory/60 sm:text-[0.72rem]"
          style={{ letterSpacing: "clamp(0.2em, 1vw, 0.32em)" }}
        >
          {site.masthead.locale}
        </div>
      </div>
      <div
        aria-hidden
        className="mx-auto mt-5 h-px max-w-[1440px] bg-gradient-to-r from-transparent via-royal-gold/30 to-transparent sm:mt-7"
      />
    </header>
  );
}
