import { Mail, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import AnimatedSection from "../ui/AnimatedSection";
import { personal } from "../../data/content";

const socialLinks = [
  {
    label: "GitHub",
    href: personal.github,
    icon: GitHubIcon,
    description: "View my repositories and open-source work",
  },
  {
    label: "LinkedIn",
    href: personal.linkedin,
    icon: LinkedInIcon,
    description: "Connect professionally",
  },
  {
    label: "Email",
    href: `mailto:${personal.email}`,
    icon: Mail,
    description: personal.email,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/[0.06] blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-teal-500/[0.05] blur-[80px]" />

          <div className="relative z-10">
            <SectionHeader
              label="Contact"
              title="Let's build something together"
              description="Open to frontend roles, contract work, and collaborations with European startups and product teams."
              className="mb-12"
            />

            <div className="grid gap-4 sm:grid-cols-3">
              {socialLinks.map((link, i) => (
                <AnimatedSection key={link.label} delay={i * 0.08}>
                  <a
                    href={link.href}
                    target={link.label !== "Email" ? "_blank" : undefined}
                    rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                    className="group flex flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-300 hover:border-emerald-500/25 hover:bg-white/[0.04]"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/15">
                      <link.icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <span className="mb-1 text-sm font-medium text-zinc-100">{link.label}</span>
                    <span className="text-xs text-zinc-500 transition-colors group-hover:text-zinc-400">
                      {link.description}
                    </span>
                  </a>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection delay={0.3} className="mt-10 flex justify-center sm:justify-start">
              <Button href={`mailto:${personal.email}`} icon={Send}>
                Send an email
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </Container>
    </section>
  );
}
