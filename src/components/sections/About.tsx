import { Code2, GraduationCap, Network, ShieldCheck, Terminal } from "lucide-react";

const focusAreas = [
  {
    title: "Build",
    value: "Practical web applications",
    detail: "Interfaces, workflows, and data-backed features.",
    icon: Code2,
  },
  {
    title: "Understand",
    value: "Systems and networking",
    detail: "Linux, virtual machines, and how software runs.",
    icon: Network,
  },
  {
    title: "Improve",
    value: "Security-aware development",
    detail: "Learning to make applications safer and more reliable.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="reveal">
          <p className="section-kicker">A little about me</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Curious by nature. Practical by choice.
          </h2>
        </div>

        <div className="reveal">
          <p className="text-lg leading-8 text-gray-300">
            I&apos;m Oscar Dziedzorm, also known as <strong className="text-white">Utech</strong>,
            a developer based in Ghana. I enjoy building useful web applications
            and understanding the technology behind them — from the interface
            people use to the databases and systems that support it.
          </p>
          <p className="mt-5 text-base leading-8 text-gray-400">
            My recent work includes a clothing brand storefront, an event
            management application, and hands-on exercises with PHP, MariaDB,
            Python, Linux, and concurrency. I&apos;m still learning, and I treat
            each project as an opportunity to improve how I plan, build, test,
            and explain software.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-400/[0.06] px-4 py-2 text-xs font-medium text-blue-200">
            <GraduationCap size={15} />
            Always learning • Always building
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {focusAreas.map((item, index) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="glass-card p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/25"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-300">
                  <Icon size={20} />
                </div>
                <span className="font-mono text-xs text-gray-600">0{index + 1}</span>
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300">{item.title}</p>
              <h3 className="mt-2 text-lg font-bold text-white">{item.value}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">{item.detail}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
