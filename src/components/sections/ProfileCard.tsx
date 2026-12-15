"use client";

import { motion } from "framer-motion";
import { Code2, MapPin, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative w-full max-w-sm"
    >
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600/50 via-cyan-500/30 to-violet-600/40 opacity-60 blur-xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-7 shadow-2xl backdrop-blur-xl sm:p-8">
        <div className="mb-6 flex justify-center">
          <span className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300">
            <span className="status-dot" /> Open to opportunities
          </span>
        </div>

        <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full border-4 border-blue-400/25 shadow-lg">
          <Image src="/profile.jpg" alt="Oscar Dziedzorm" fill sizes="128px" className="object-cover" />
        </div>

        <div className="mt-6 text-center">
          <h3 className="text-2xl font-black text-white">Oscar Dziedzorm</h3>
          <p className="mt-1 font-semibold text-blue-300">Utech</p>
          <p className="mt-3 text-sm leading-6 text-gray-400">
            Software Developer
            <br />
            Web Applications & Systems
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-400">
          <MapPin size={15} /> Ghana
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-sm text-gray-300">
            <Code2 size={17} className="text-blue-300" /> Development
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-sm text-gray-300">
            <ShieldCheck size={17} className="text-cyan-300" /> Security
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {["Next.js", "PHP", "MariaDB", "Python", "Linux", "Git"].map((technology) => (
            <span key={technology} className="rounded-full border border-blue-400/10 bg-blue-400/[0.07] px-3 py-1 text-[11px] text-blue-200">
              {technology}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
