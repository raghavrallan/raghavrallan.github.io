import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CapabilityGrid } from "@/components/sections/CapabilityGrid";
import { Contact } from "@/components/sections/Contact";
import { Domains } from "@/components/sections/Domains";
import { Hero } from "@/components/sections/Hero";
import { Principles } from "@/components/sections/Principles";
import { StackMatrix } from "@/components/sections/StackMatrix";
import { SystemsBoard } from "@/components/sections/SystemsBoard";
import { Timeline } from "@/components/sections/Timeline";
import { TopologyExplorer } from "@/components/sections/TopologyExplorer";
import { Section } from "@/components/ui/Section";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <Hero />

        <Section
          id="capabilities"
          index="02"
          kicker="capabilities"
          title="How I create impact"
          description="I design, build and operate production-grade cloud systems. Each capability below is a service I own end to end — expand one to see the practices behind it."
        >
          <div className="space-y-10">
            <Domains />
            <CapabilityGrid />
          </div>
        </Section>

        <Section
          id="systems"
          index="03"
          kicker="deployed systems"
          title="Systems I have built and operated"
          description="Not portfolio pieces — production systems, each with the problem it solved, the reliability design behind it and the outcome it produced. Source is linked where the repository is public. Open a case study to read the full postmortem."
        >
          <SystemsBoard />
        </Section>

        <Section
          id="architecture"
          index="04"
          kicker="reference architecture"
          title="System architecture & engineering thinking"
          description="The architecture I design against, layer by layer. For every node I answer the same four questions: how it scales, how it fails, how I know, and how it is secured. Select a layer to inspect it."
        >
          <TopologyExplorer />
        </Section>

        <Section
          id="timeline"
          index="05"
          kicker="service ownership"
          title="Where I have carried the pager"
          description="Four years of ownership across consulting, platform engineering and multi-cloud infrastructure automation — framed by what was operated rather than what was listed on a résumé."
        >
          <Timeline />
        </Section>

        <Section
          id="stack"
          index="06"
          kicker="component model"
          title="The stack, as system components"
          description="Every tool below is tied to the systems it actually ran in. Select one to see where it was used in production."
        >
          <StackMatrix />
        </Section>

        <Section
          id="principles"
          index="07"
          kicker="engineering principles"
          title="How I think about production"
          description="Principles are only worth stating if they change decisions. These do — they are the arguments I make when reliability and delivery pressure disagree."
        >
          <Principles />
        </Section>

        <Section
          id="contact"
          index="08"
          kicker="open a channel"
          title="Contact"
          description="Reach me directly, or interrogate this profile through the console — it answers from the same data that renders this page."
        >
          <Contact />
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
