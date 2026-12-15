import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Shirt,
  ShoppingBag,
  TerminalSquare,
} from "lucide-react";
import type { ProjectPreviewVariant } from "@/types/project";

interface Props {
  variant: ProjectPreviewVariant;
}

function StorefrontPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-[#101015] p-3 text-white sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-sm font-black tracking-[0.2em]"><Shirt size={17} className="text-amber-300" /> YBG</div>
        <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-slate-400"><span>Collections</span><span>New in</span><ShoppingBag size={14} /></div>
      </div>
      <div className="grid h-[calc(100%-45px)] grid-cols-[1.1fr_.9fr] items-center gap-3">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-amber-300">YBG GARMENTS</p>
          <h3 className="mt-2 text-xl font-black leading-tight sm:text-4xl">Find your<br />next look.</h3>
          <p className="mt-2 max-w-xs text-[9px] leading-4 sm:mt-3 sm:text-[10px] sm:leading-5 text-slate-400 sm:text-xs">A considered storefront for everyday style.</p>
          <span className="mt-3 inline-flex rounded-lg sm:mt-4 bg-amber-300 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-black">Explore collection</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="aspect-[3/4] rounded-xl border border-white/10 bg-gradient-to-br from-stone-500/50 to-zinc-900" />
          <div className="mt-7 aspect-[3/4] rounded-xl border border-white/10 bg-gradient-to-br from-amber-100/30 to-stone-900" />
        </div>
      </div>
    </div>
  );
}

function EventsPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-[#091321] p-3 text-white sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-sm font-bold"><CalendarDays size={17} className="text-cyan-300" /> Event Desk</div>
        <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2 py-1 text-[8px] uppercase tracking-wider text-cyan-200">Management</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-5">
        {["Discover", "Register", "Manage"].map((label, i) => (
          <div key={label} className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
            <div className="text-sm font-bold text-white">0{i + 1}</div>
            <div className="mt-1 text-[8px] uppercase tracking-wider text-slate-500">{label}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-white/10 sm:mt-4 bg-slate-950/60 p-3">
        <div className="flex items-center justify-between text-[9px] text-slate-400"><span>ATTENDEE WORKFLOW</span><ClipboardList size={13} className="text-cyan-300" /></div>
        {["Event discovery", "Registration & tickets", "Check-in & reports"].map((label) => (
          <div key={label} className="mt-3 flex items-center gap-2 text-[10px] text-slate-200">
            <CheckCircle2 size={13} className="text-emerald-300" /> {label}
          </div>
        ))}
      </div>
    </div>
  );
}

function VenueFlowPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-[#10131b] p-3 text-white sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="text-sm font-black tracking-[0.16em]">VENUE<span className="text-cyan-300">FLOW</span></div>
        <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2 py-1 text-[8px] uppercase tracking-wider text-amber-200">In development</span>
      </div>
      <div className="mt-3 grid gap-2 sm:mt-5 sm:gap-3 sm:grid-cols-[1fr_.8fr]">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <p className="text-[9px] uppercase tracking-[0.2em] text-cyan-200">Event request</p>
          <h3 className="mt-2 text-lg font-bold">Plan with clarity.</h3>
          <p className="mt-2 text-[10px] leading-5 text-slate-400">A guided path from enquiry to coordinated planning.</p>
          <div className="mt-4 h-1.5 rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-cyan-300" /></div>
        </div>
        <div className="space-y-2">
          {["Request details", "Quotation review", "Payment overview"].map((item, i) => (
            <div key={item} className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/50 p-2 text-[9px] text-slate-300">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-200">{i + 1}</span>{item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LearningPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-[#07101f] p-3 text-white sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-sm font-bold"><GraduationCap size={18} className="text-emerald-300" /> UTECH Learning Hub</div>
        <span className="text-[9px] uppercase tracking-wider text-slate-500">Learn by exploring</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-5">
        {[["Networking", "OSI & TCP/IP"], ["Linux", "Command line"], ["Security", "Core concepts"]].map(([label, detail]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <BookOpen size={15} className="text-emerald-300" />
            <p className="mt-3 text-[10px] font-bold">{label}</p>
            <p className="mt-1 text-[8px] text-slate-500">{detail}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-xl sm:mt-3 border border-emerald-300/10 bg-emerald-300/[0.04] p-3 text-[10px] text-emerald-200">
        <TerminalSquare size={14} /> Short lessons. Practical understanding.
      </div>
    </div>
  );
}

function SystemsPreview() {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[#080d16] p-5 font-mono text-xs text-slate-300 sm:p-7">
      <div className="flex items-center gap-2 border-b border-white/10 pb-3"><TerminalSquare size={16} className="text-emerald-300" /> lab@utech:~</div>
      <div className="space-y-2 py-3 sm:space-y-3 sm:py-4">
        <p><span className="text-emerald-300">$</span> uname -a</p>
        <p className="text-slate-500">Linux • virtual machines • practical labs</p>
        <p><span className="text-emerald-300">$</span> ip route</p>
        <p className="text-slate-500">Networking fundamentals and troubleshooting</p>
        <p><span className="text-emerald-300">$</span> learn --continue</p>
      </div>
      <div className="text-[9px] uppercase tracking-[0.2em] text-emerald-300">Hands-on learning in progress</div>
    </div>
  );
}

export default function ProjectPreview({ variant }: Props) {
  let content;

  switch (variant) {
    case "storefront":
      content = <StorefrontPreview />;
      break;
    case "events":
      content = <EventsPreview />;
      break;
    case "venueflow":
      content = <VenueFlowPreview />;
      break;
    case "learning":
      content = <LearningPreview />;
      break;
    case "systems":
      content = <SystemsPreview />;
      break;
  }

  return (
    <div className="relative h-full">
      {content}
      <span className="absolute bottom-3 right-3 rounded-md border border-white/10 bg-black/65 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-slate-300 backdrop-blur">
        Illustrative preview
      </span>
    </div>
  );
}
