import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { site } from "../data/site";
import useActiveSection from "../hooks/useActiveSection";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Education", "#education"],
];
const ids = links.map(([, href]) => href.slice(1));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled || open ? "border-white/10 bg-black/90" : "border-transparent bg-black/30"
      }`}
    >
      <div className="container-width flex h-16 items-center justify-between sm:h-18">
        <a href="#home" className="min-w-0 text-base font-bold tracking-tight sm:text-lg" aria-label="Back to top">
          <span className="text-white">{'<'}</span>
          <span className="text-amber-400 uppercase">{site.name}</span>
          <span className="text-white">{'>'}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map(([label, href]) => {
            const isActive = active === href.slice(1);
            return (
              <a
                key={label}
                href={href}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 text-sm transition ${
                  isActive ? "bg-white/[.07] text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {label}
              </a>
            );
          })}
          <a
            href={site.resume}
            className="ml-3 inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-sm font-medium transition hover:border-amber-400/50 hover:text-amber-300"
          >
            Resume <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-white/10 p-2 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/95 px-5 py-6 md:hidden">
          <nav className="container-width flex flex-col gap-1" aria-label="Mobile">
            {links.map(([label, href]) => {
              const isActive = active === href.slice(1);
              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-3 text-base transition ${
                    isActive ? "bg-white/[.06] text-white" : "text-zinc-300"
                  }`}
                >
                  {label}
                </a>
              );
            })}
            <a
              href={site.resume}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-3 text-base font-medium text-amber-300"
            >
              Download Resume <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
