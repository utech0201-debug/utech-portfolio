"use client";

import { motion } from "framer-motion";
import { Activity, Box, Clock3, Code2, FileCode2, Gauge, Layers3 } from "lucide-react";
import type { Project } from "@/types/project";

interface Props {
  project: Project;
}

const iconMap = { Activity, Box, Clock3, Code2, FileCode2, Gauge, Layers3 };

export default function ProjectStats({ project }: Props) {
  const projectStats = project.stats;
  if (!projectStats) return null;

  const defaultStats = [
    { label: "Lines of Code", value: projectStats.linesOfCode, icon: "Code2" },
    { label: "Components", value: projectStats.components.toString(), icon: "Box" },
    { label: "Files", value: projectStats.files.toString(), icon: "FileCode2" },
    { label: "Development", value: projectStats.duration, icon: "Clock3" },
    { label: "Performance", value: `${projectStats.performance}%`, icon: "Gauge", progress: projectStats.performance },
    { label: "Version", value: projectStats.version, icon: "Layers3" },
  ];

  const stats = projectStats.metrics ?? defaultStats;
  return (
    <section className="py-10">
      <div className="mb-8 rounded-3xl border border-white/10 bg-white/[0.035] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">Project metrics</p>
        <h2 className="mt-2 text-2xl font-black text-white">Measured project details</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? Activity;
          return (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.05 }} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <Icon size={20} className="text-blue-300" />
              <p className="mt-5 text-2xl font-black text-white">{stat.value}</p>
              <p className="mt-2 text-sm text-gray-500">{stat.label}</p>
              {stat.progress !== undefined && <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-blue-500" style={{ width: `${stat.progress}%` }} /></div>}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
