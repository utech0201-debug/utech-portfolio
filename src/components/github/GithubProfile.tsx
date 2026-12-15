import Image from "next/image";
import Link from "next/link";
import { SiGithub } from "react-icons/si";
import { getGithubProfile } from "@/lib/github-profile";

export default async function GithubProfile() {
  let profile: Awaited<ReturnType<typeof getGithubProfile>> | null = null;

  try {
    profile = await getGithubProfile();
  } catch (error) {
    console.error("GitHub profile unavailable:", error);
  }

  if (!profile) {
    return (
      <section id="github" className="mx-auto max-w-7xl px-6 py-16">
        <div className="glass-card flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="section-kicker">Open source</p>
            <h2 className="mt-2 text-2xl font-black text-white">Explore my work on GitHub.</h2>
            <p className="mt-2 text-sm text-gray-400">Visit my profile to browse repositories and current projects.</p>
          </div>
          <Link href="https://github.com/utech0201-debug" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-black transition hover:bg-gray-200">
            <SiGithub size={18} /> Visit GitHub
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section id="github" className="mx-auto max-w-7xl px-6 py-16">
      <div className="glass-card overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <Image src={profile.avatar} alt={profile.name} width={88} height={88} className="rounded-full border border-white/15" />
          <div className="min-w-0 flex-1 text-center md:text-left">
            <p className="section-kicker">On GitHub</p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">{profile.name}</h2>
            <p className="mt-1 font-mono text-sm text-blue-300">@{profile.username}</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">{profile.bio}</p>
          </div>
          <a href={profile.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-black transition hover:-translate-y-0.5 hover:bg-gray-200">
            <SiGithub size={18} /> View GitHub
          </a>
        </div>
        <div className="mt-7 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
          <StatCard value={profile.repositories} label="Public repositories" />
          <StatCard value={profile.followers} label="Followers" />
          <StatCard value={profile.following} label="Following" />
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-center">
      <p className="text-2xl font-black text-white">{value}</p>
      <p className="mt-1 text-xs text-gray-500">{label}</p>
    </div>
  );
}
