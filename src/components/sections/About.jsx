import { Code2, Layers, Sparkles } from "lucide-react";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import AnimatedSection from "../ui/AnimatedSection";
import { about } from "../../data/content";

const highlights = [
  {
    icon: Code2,
    title: "Clean architecture",
    description: "Component-driven React apps with maintainable structure and thoughtful state management.",
  },
  {
    icon: Layers,
    title: "Scalable UI systems",
    description: "Design systems and Tailwind workflows that scale across products and teams.",
  },
  {
    icon: Sparkles,
    title: "AI-integrated UX",
    description: "Interfaces that weave AI capabilities into intuitive, production-ready experiences.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeader
          label="About"
          title="Building interfaces with intent"
          description="Focused on the intersection of engineering craft and product thinking."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimatedSection>
            <div className="space-y-5">
              {about.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-zinc-400">
                  {paragraph}
                </p>
              ))}
            </div>
          </AnimatedSection>

          <div className="grid gap-4 sm:grid-cols-1">
            {highlights.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.08}>
                <div className="group rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04]">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/15">
                    <item.icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <h3 className="mb-1.5 text-sm font-medium text-zinc-100">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-500">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
