import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import ScrollProgress from "@/components/shared/ScrollProgress";
import { PersonStructuredData } from "@/components/seo/StructuredData";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import ProjectGrid from "@/components/projects/ProjectGrid";
import GithubProfile from "@/components/github/GithubProfile";

export default function Home() {
  return (
    <>
      <PersonStructuredData siteUrl="https://utech-portfolio.vercel.app" />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10 min-h-screen bg-transparent text-[var(--foreground)] transition-colors duration-300">
        <Hero />
        <About />
        <Skills />
        <ProjectGrid />

        <section className="mx-auto max-w-7xl px-6 py-10">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-500/[0.08] via-slate-950/70 to-blue-500/[0.08] p-7 sm:p-10">
            <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  <BookOpen size={15} /> Learning beyond projects
                </div>
                <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">I believe good developers never stop exploring.</h2>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  My Learning Lab collects short visual lessons on networking,
                  cybersecurity, Linux, and computer systems.
                </p>
              </div>
              <Link href="/learning" className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-300/10 px-5 py-3 text-sm font-semibold text-emerald-100 transition hover:-translate-y-0.5 hover:bg-emerald-300/15">
                Explore the Learning Lab <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <GithubProfile />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
