import { useState } from "react";
import {
  Code2,
  Layers,
  Settings2,
  FileCode2,
  Braces,
  Wind,
  Box,
  LayoutTemplate,
  Puzzle,
  MonitorSmartphone,
  PenTool,
  Globe,
  GitBranch,
  Github,
  Terminal,
  Chrome,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Crafting responsive and interactive web experiences using modern frontend technologies.",
    icon: Code2,
    items: [
      { name: "HTML", icon: FileCode2, color: "text-orange-400" },
      { name: "CSS", icon: Braces, color: "text-blue-400" },
      { name: "Bootstrap", icon: Box, color: "text-violet-400" },
      { name: "Tailwind CSS", icon: Wind, color: "text-cyan-400" },
      { name: "JavaScript", icon: Code2, color: "text-yellow-400" },
      { name: "React", icon: Code2, color: "text-sky-400" },
    ],
  },
  {
    id: "cms",
    title: "CMS & UI",
    description: "Building flexible layouts and polished interfaces with popular CMS and design tools.",
    icon: Layers,
    items: [
      { name: "WordPress", icon: Globe, color: "text-blue-300" },
      { name: "Elementor", icon: LayoutTemplate, color: "text-pink-400" },
      { name: "Beaver Builder", icon: Puzzle, color: "text-amber-300" },
      { name: "Responsive Design", icon: MonitorSmartphone, color: "text-emerald-400" },
      { name: "UI Implementation", icon: PenTool, color: "text-rose-400" },
      { name: "Wix", icon: Box, color: "text-zinc-300" },
      { name: "Square Online", icon: Globe, color: "text-zinc-300" },
      { name: "Webflow", icon: Wind, color: "text-blue-400" },
    ],
  },
  {
    id: "workflow",
    title: "Workflow",
    description: "Tools that keep development organized, versioned and efficient.",
    icon: Settings2,
    items: [
      { name: "Git", icon: GitBranch, color: "text-orange-400" },
      { name: "GitHub", icon: Github, color: "text-zinc-200" },
      { name: "VS Code", icon: Terminal, color: "text-sky-400" },
      { name: "Browser DevTools", icon: Chrome, color: "text-amber-300" },
    ],
  },
];

export default function Skills() {
  const [active, setActive] = useState("frontend");
  const current = groups.find((g) => g.id === active) || groups[0];
  const Icon = current.icon;

  return (
    <section id="skills" className="relative overflow-hidden border-y border-white/5 bg-white/[.015] py-16 sm:py-24">
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-[380px] w-[380px] rounded-full bg-amber-500/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-width relative">
        <Reveal>
          <SectionHeading number="02" label="Skills" title="Tools I use to build.">
            <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
              Modern tools and technologies to create fast, scalable and beautiful websites.
            </p>
          </SectionHeading>
        </Reveal>

        {/* Tabs — scroll on small screens */}
        <Reveal delay={80}>
          <div className="mt-8 -mx-1 overflow-x-auto tabs-scroll sm:mt-10 sm:mx-0" role="tablist" aria-label="Skill categories">
            <div className="flex min-w-max gap-1 border-b border-white/10 px-1 sm:min-w-0 sm:flex-wrap sm:px-0">
              {groups.map(({ id, title, icon: TabIcon }) => {
                const isActive = active === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(id)}
                    className={`relative inline-flex shrink-0 items-center gap-2 px-3 py-3 text-sm font-medium transition sm:px-4 ${
                      isActive ? "text-amber-400" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    <TabIcon size={16} strokeWidth={2} />
                    {title}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.6)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Active panel card */}
        <Reveal delay={120} key={current.id}>
          <div
            role="tabpanel"
            className="glass mt-6 flex flex-col gap-5 rounded-2xl border border-amber-400/15 p-5 sm:mt-8 sm:gap-6 sm:rounded-3xl sm:p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8"
          >
            <div className="flex shrink-0 items-start gap-4 sm:max-w-xs sm:flex-col sm:items-start">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-400 shadow-[0_0_24px_-4px_rgba(245,158,11,0.45)] sm:h-14 sm:w-14">
                <Icon size={22} strokeWidth={1.75} className="sm:hidden" />
                <Icon size={26} strokeWidth={1.75} className="hidden sm:block" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white sm:text-xl">{current.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-zinc-400 sm:mt-2">{current.description}</p>
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <ul className="flex flex-wrap gap-2 sm:gap-2.5">
                {current.items.map(({ name, icon: ItemIcon, color }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-amber-400/30 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm"
                  >
                    <ItemIcon size={14} className={color} strokeWidth={2} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
