"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/types/project";

interface Props {
  projects: Project[];
}

export default function ProjectFilter({ projects }: Props) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [technology, setTechnology] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category))).sort()],
    [projects]
  );

  const technologies = useMemo(
    () => ["All", ...Array.from(new Set(projects.flatMap((project) => project.technologies))).sort()],
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const searchableText = [
        project.title,
        project.category,
        project.description,
        project.overview,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);
      const matchesCategory = category === "All" || project.category === category;
      const matchesTechnology =
        technology === "All" || project.technologies.includes(technology);

      return matchesSearch && matchesCategory && matchesTechnology;
    });
  }, [projects, search, category, technology]);

  const hasActiveFilters =
    search.trim().length > 0 || category !== "All" || technology !== "All";

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setTechnology("All");
  }

  return (
    <section aria-label="Filter projects">
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <label htmlFor="project-search" className="mb-2 block text-xs font-medium text-gray-400">
              Search projects
            </label>
            <div className="relative">
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                id="project-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Name, description, or technology..."
                className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="project-category" className="mb-2 block text-xs font-medium text-gray-400">
              Project type
            </label>
            <select
              id="project-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All project types" : item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="project-technology" className="mb-2 block text-xs font-medium text-gray-400">
              Technology
            </label>
            <select
              id="project-technology"
              value={technology}
              onChange={(event) => setTechnology(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10"
            >
              {technologies.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All technologies" : item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <p className="flex items-center gap-2 text-xs text-gray-400" role="status" aria-live="polite">
            <SlidersHorizontal size={14} aria-hidden="true" />
            Showing <span className="font-semibold text-white">{filteredProjects.length}</span>
            of <span className="font-semibold text-white">{projects.length}</span> projects
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-blue-300 transition hover:bg-blue-400/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <X size={14} aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <div className="col-span-full rounded-3xl border border-dashed border-white/10 bg-white/[0.03] px-6 py-16 text-center">
            <Search size={28} aria-hidden="true" className="mx-auto text-gray-600" />
            <h3 className="mt-4 text-lg font-bold text-white">No projects found</h3>
            <p className="mt-2 text-sm text-gray-400">
              Try a different keyword, project type, or technology.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
