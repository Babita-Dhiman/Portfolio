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
    <section id="skills" className="relative overflow-hidden border-y border-white/5 bg-white/[.015] py-24">
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-[380px] w-[380px] rounded-full bg-amber-500/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-width relative">
        <Reveal>
          <SectionHeading number="02" label="Skills" title="Tools I use to build.">
            <p className="mt-3 max-w-xl text-zinc-400">
              Modern tools and technologies to create fast, scalable and beautiful websites.
            </p>
          </SectionHeading>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={80}>
          <div
            className="mt-10 flex flex-wrap gap-1 border-b border-white/10"
            role="tablist"
            aria-label="Skill categories"
          >
            {groups.map(({ id, title, icon: TabIcon }) => {
              const isActive = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition ${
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
        </Reveal>

        {/* Active panel card */}
        <Reveal delay={120} key={current.id}>
          <div
            role="tabpanel"
            className="glass mt-8 flex flex-col gap-6 rounded-3xl border border-amber-400/15 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8"
          >
            <div className="flex shrink-0 items-start gap-4 sm:max-w-xs sm:flex-col sm:items-start">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-400 shadow-[0_0_24px_-4px_rgba(245,158,11,0.45)]">
                <Icon size={26} strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">{current.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{current.description}</p>
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <ul className="flex flex-wrap gap-2.5">
                {current.items.map(({ name, icon: ItemIcon, color }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-3.5 py-2 text-sm font-medium text-zinc-200 transition hover:border-amber-400/30"
                  >
                    <ItemIcon size={15} className={color} strokeWidth={2} />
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
