import Head from "next/head";
import { SectionFrame, RuleSpacer } from "@/components/ui/section-frame";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { FancyButton } from "@/components/ui/fancy-button";
import { LineBackground } from "@/components/ui/line-background";
import { TextLoop } from "@/components/text-loop";
import SiteFooter from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>Simply UI</title>
      </Head>

      <main>
        <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-6">
          <LineBackground />
          <div className="relative flex flex-col items-center gap-8 text-center">
            <TextLoop
              staticText="Learning shouldn't need"
              rotatingTexts={["ten tabs", "rewinding twice", "a second screen"]}
              className="text-[clamp(2rem,6vw,4.5rem)]"
            />
            <Reveal delay={0.2}>
              <FancyButton>See the components</FancyButton>
            </Reveal>
          </div>
        </section>

        <SectionFrame id="components">
          <SectionHeader
            eyebrow="Design system"
            title="The pieces this page is built from"
            description="These are the presentational components from the Simply website: layout frames, reveal animations, buttons and backgrounds. They carry the look only."
          />
        </SectionFrame>

        <RuleSpacer cells={3} />

        <SiteFooter />
      </main>
    </>
  );
}
