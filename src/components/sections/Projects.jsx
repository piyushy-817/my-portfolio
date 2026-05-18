import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "../ui/SocialIcons";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Badge from "../ui/Badge";
import AnimatedSection from "../ui/AnimatedSection";
import { projects } from "../../data/content";

function ProjectThumbnail({ project }) {
  const icons = {
    "ai-component-generator": (
      <div className="flex h-full flex-col gap-3 p-6">
        <div className="flex gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
        </div>
        <div className="flex flex-1 gap-3">
          <div className="w-1/3 space-y-2 rounded-lg border border-white/[0.06] bg-black/20 p-3">
            <div className="h-2 w-full rounded bg-emerald-500/30" />
            <div className="h-2 w-3/4 rounded bg-white/10" />
            <div className="h-2 w-1/2 rounded bg-white/10" />
          </div>
          <div className="flex flex-1 flex-col gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
            <div className="h-16 rounded-md border border-dashed border-emerald-500/30 bg-emerald-500/10" />
            <div className="mt-auto flex gap-2">
              <div className="h-6 flex-1 rounded bg-emerald-500/20" />
              <div className="h-6 w-12 rounded bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    ),
    "whatsapp-clone": (
      <div className="flex h-full">
        <div className="w-1/3 border-r border-white/[0.06] bg-black/20 p-3">
          <div className="mb-3 h-6 rounded bg-white/10" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="mb-2 flex items-center gap-2">
              <div className="h-6 w-6 shrink-0 rounded-full bg-teal-500/30" />
              <div className="h-2 flex-1 rounded bg-white/10" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-col p-3">
          <div className="mb-3 h-6 rounded bg-white/10" />
          <div className="flex-1 space-y-2">
            <div className="ml-auto h-8 w-2/3 rounded-2xl rounded-tr-sm bg-emerald-500/25" />
            <div className="h-8 w-1/2 rounded-2xl rounded-tl-sm bg-white/10" />
            <div className="ml-auto h-8 w-3/5 rounded-2xl rounded-tr-sm bg-emerald-500/25" />
          </div>
        </div>
      </div>
    ),
    oneindia: (
      <div className="flex h-full flex-col gap-3 p-6">
        <div className="h-8 rounded bg-white/10" />
        <div className="grid flex-1 grid-cols-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-lg border border-white/[0.06] bg-black/20 p-2">
              <div className="mb-2 h-12 rounded bg-cyan-500/15" />
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="mt-1 h-2 w-2/3 rounded bg-white/10" />
            </div>
          ))}
        </div>
        <div className="h-2 w-1/3 rounded bg-teal-500/30" />
      </div>
    ),
  };

  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden rounded-t-xl bg-gradient-to-br ${project.gradient} border-b border-white/[0.06]`}
    >
      <div className="absolute inset-0 bg-[#0a0a0b]/40" />
      <div className="relative h-full">{icons[project.id]}</div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <AnimatedSection delay={index * 0.1}>
      <motion.article
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-300 hover:border-white/[0.1] hover:bg-white/[0.03]"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
      >
        <ProjectThumbnail project={project} />

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-emerald-300">
              {project.title}
            </h3>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400" />
          </div>

          <p className="mb-4 text-sm leading-relaxed text-zinc-500">{project.description}</p>

          <ul className="mb-5 flex flex-wrap gap-x-3 gap-y-1">
            {project.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-center gap-1.5 text-xs text-zinc-500">
                <span className="h-1 w-1 rounded-full bg-emerald-500/60" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mb-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-white/[0.14] hover:text-zinc-100"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-400 transition-all hover:border-emerald-500/35 hover:bg-emerald-500/15"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </AnimatedSection>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeader
          label="Projects"
          title="Selected work"
          description="Production-focused projects spanning AI tooling, real-time applications, and large-scale platforms."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
