"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Radio } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { Project } from "@/types/project";
import ProjectPreview from "@/components/projects/ProjectPreview";

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.035] shadow-xl shadow-black/10 transition hover:border-blue-400/25 hover:bg-white/[0.05]"
    >
      <div className="relative h-40 overflow-hidden sm:h-52 border-b border-white/10 bg-slate-950">
        {project.preview ? (
          <ProjectPreview variant={project.preview} />
        ) : project.image ? (
          <Image src={project.image} alt={project.title + " preview"} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-blue-950/40 text-blue-300">Project preview</div>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-200 backdrop-blur">
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-blue-300">{project.category}</p>
            <h3 className="mt-1.5 text-lg font-bold sm:mt-2 sm:text-xl tracking-tight text-white">{project.title}</h3>
          </div>
          <span className="mt-1 shrink-0 font-mono text-[10px] text-gray-600">{String(project.id).padStart(2, "0")}</span>
        </div>

        <p className="mt-3 flex-1 text-sm leading-6 sm:mt-4 sm:leading-7 text-gray-400">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
          {project.technologies.slice(0, 4).map((technology) => (
            <span key={technology} className="rounded-lg border border-white/10 bg-black/20 px-2 py-1 text-[10px] sm:px-2.5 sm:py-1.5 sm:text-[11px] text-gray-400">{technology}</span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4 sm:mt-6 sm:pt-5">
          <Link href={`/projects/${project.slug}`} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500">
            Case study <ArrowRight size={15} />
          </Link>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo`} className="inline-flex items-center justify-center rounded-xl border border-white/10 px-3 py-2.5 text-sm text-gray-300 transition hover:border-blue-400/30 hover:text-white">
              <ExternalLink size={16} />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} source code`} className="inline-flex items-center justify-center rounded-xl border border-white/10 px-3 py-2.5 text-sm text-gray-300 transition hover:border-blue-400/30 hover:text-white">
              <SiGithub size={16} />
            </a>
          )}
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-gray-600">
          <Radio size={11} className={project.status === "In progress" ? "text-amber-300" : "text-emerald-300"} />
          {project.status === "In progress" ? "Active development" : project.status === "Learning" ? "Ongoing learning" : "Project available"}
        </p>
      </div>
    </motion.article>
  );
}
