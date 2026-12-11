import { SiteHeader } from "@/components/SiteHeader";
import { ComingSoonHero } from "@/components/ComingSoonHero";
import { ConferenceIntroduction } from "@/components/ConferenceIntroduction";
import { SiteFooter } from "@/components/SiteFooter";
import { IntroReveal } from "@/components/IntroReveal";

export default function Page() {
  return (
    <>
      <IntroReveal />
      <main className="relative mx-auto flex min-h-[100svh] w-full flex-col">
        <SiteHeader />
        <ComingSoonHero />
        <ConferenceIntroduction />
        <SiteFooter />
      </main>
    </>
  );
}
