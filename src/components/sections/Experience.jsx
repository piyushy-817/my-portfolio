import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import AnimatedSection from "../ui/AnimatedSection";
import { experience } from "../../data/content";

function TimelineItem({ item, index, isLast }) {
  return (
    <AnimatedSection delay={index * 0.12} className="relative flex gap-6 pb-12 last:pb-0">
      <div className="relative flex flex-col items-center">
        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        {!isLast && (
          <div className="absolute top-10 h-full w-px bg-gradient-to-b from-emerald-500/30 to-transparent" />
        )}
      </div>

      <div className="flex-1 pt-1">
        <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-base font-semibold text-zinc-100">{item.role}</h3>
          <span className="text-xs font-medium text-emerald-400/80">{item.period}</span>
        </div>
        <p className="mb-3 text-sm font-medium text-zinc-400">{item.company}</p>
        <p className="mb-4 text-sm leading-relaxed text-zinc-500">{item.description}</p>
        <ul className="space-y-2">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 text-sm text-zinc-500">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-500/60" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeader
          label="Experience"
          title="Where I've built"
          description="Production experience across high-traffic media platforms and client-facing React applications."
        />

        <div className="mx-auto max-w-3xl">
          {experience.map((item, i) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={i}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
