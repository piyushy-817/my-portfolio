import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import { personal } from "../../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-emerald-500/20 bg-emerald-500/10 text-xs font-bold text-emerald-400">
              PY
            </span>
            <div>
              <p className="text-sm font-medium text-zinc-200">{personal.name}</p>
              <p className="text-xs text-zinc-500">Frontend Developer</p>
            </div>
          </div>

          <p className="text-xs text-zinc-500">
            © {year} {personal.name}. Crafted with React & Tailwind.
          </p>

          <a
            href="#"
            className="group flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-emerald-400"
          >
            Back to top
            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
