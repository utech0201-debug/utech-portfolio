import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectGrid() {
  const featured = projects.slice(0, 3);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24 sm:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="section-kicker">Selected work</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Real projects. Practical problem-solving.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-400">
            A selection of applications and learning projects I have worked on.
            Each one represents a different part of my development journey.
          </p>
        </div>
        <Link href="/projects" className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-gray-200 transition hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-blue-400/[0.08] hover:text-white">
          View all projects <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
