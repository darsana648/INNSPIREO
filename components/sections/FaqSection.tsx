import { faqIntro, faqs } from "@/lib/site";
import Accordion from "@/components/ui/Accordion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FaqSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="shell grid gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
        <SectionHeading
          kicker={faqIntro.label}
          script={faqIntro.script}
          title={faqIntro.title}
          className="md:sticky md:top-32 md:self-start"
        />

        <Reveal delay={150}>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
