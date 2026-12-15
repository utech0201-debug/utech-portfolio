"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import ProfileCard from "./ProfileCard";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] items-center overflow-hidden px-6 pb-16 pt-28 sm:pt-32 lg:pt-24"
    >
      <div className="pointer-events-none absolute left-[12%] top-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-[12%] h-64 w-64 rounded-full bg-cyan-500/[0.07] blur-[110px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-center lg:text-left"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-200">
            <span className="status-dot" />
            Ghana-based • Software Developer
          </div>

          <p className="font-mono text-sm text-gray-500">Hello, I&apos;m Oscar</p>
          <h1 className="mt-3 text-6xl font-black tracking-[-0.065em] text-white sm:text-7xl md:text-8xl lg:text-[7rem]">
            Utech<span className="text-blue-400">.</span>
          </h1>

          <h2 className="mx-auto mt-6 max-w-2xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:mx-0">
            I build useful web applications and explore the systems behind them.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg lg:mx-0">
            I enjoy turning ideas into practical software, working with data,
            and learning how reliable systems are designed, built, and secured.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500"
            >
              Explore my projects <ArrowUpRight size={17} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 font-semibold text-gray-100 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-blue-400/[0.08]"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-gray-500 lg:justify-start">
            <a href="/Utech-CV.pdf" download="Oscar_Dziedzorm_CV.pdf" className="inline-flex items-center gap-2 transition hover:text-white">
              <Download size={15} /> Download CV
            </a>
            <a href="https://github.com/utech0201-debug" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition hover:text-white">
              <SiGithub size={17} />
            </a>
            <a href="https://www.linkedin.com/in/Utech0201" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition hover:text-white">
              <FaLinkedinIn size={17} />
            </a>
            <a href="#about" className="inline-flex items-center gap-2 transition hover:text-white">
              More about me <ArrowDown size={14} />
            </a>
          </div>

          <p className="mt-8 text-xs text-gray-600">
            Interested in internships, meaningful projects, and collaborative learning.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/[0.08] blur-2xl" />
            <div className="relative">
              <ProfileCard />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
