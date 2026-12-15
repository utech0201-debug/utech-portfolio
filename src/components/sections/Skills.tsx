const groups = [
  {
    title: "Web development",
    description: "Technologies used to build and refine web interfaces.",
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend & data",
    description: "Application logic, server-side work, and relational data.",
    skills: ["PHP", "MariaDB", "MySQL", "SQL", "REST concepts"],
  },
  {
    title: "Systems & security",
    description: "Practical tools and topics I continue to explore hands-on.",
    skills: ["Python", "Bash", "Linux", "Kali Linux", "Networking", "VirtualBox"],
  },
  {
    title: "Development workflow",
    description: "Tools used to build, test, document, and collaborate.",
    skills: ["Git", "GitHub", "VS Code", "XAMPP", "Command Line"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-24 sm:py-28">
      <div className="reveal">
        <p className="section-kicker">Tools & technologies</p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              The tools I work and learn with.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
              A practical toolkit built through projects, coursework, and hands-on exploration.
              I keep learning rather than treating this list as a measure of expertise.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-gray-600">Learning in progress</span>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
          {groups.map((group, index) => (
            <article
              key={group.title}
              className="glass-card p-5 sm:p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/25"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300">0{index + 1} / toolkit</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{group.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">{group.description}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-gray-500">
                  {group.skills.length} items
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-lg border border-white/10 bg-white/[0.035] px-2.5 py-1.5 text-xs text-gray-300 transition hover:border-blue-400/25 hover:bg-blue-400/[0.08] hover:text-white">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
