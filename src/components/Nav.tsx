import { useEffect, useState } from "react";
import Magnetic from "./Magnetic";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div
          className={`flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "panel rounded-full px-5 py-2.5"
              : "px-0 py-0"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 group">
            <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-bone font-serif text-lg italic">
              a
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-medium tracking-tight text-ink">akash<span className="text-muted">.dev</span></span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Magnetic key={l.href} strength={0.2}>
                <a
                  href={l.href}
                  className="relative px-4 py-2 text-sm text-ink/80 hover:text-ink transition-colors"
                >
                  <span className="relative">
                    {l.label}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-ink transition-all duration-500 group-hover:w-full" />
                  </span>
                </a>
              </Magnetic>
            ))}
          </nav>

          <div className="hidden md:block">
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-bone hover:bg-accent transition-colors duration-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent group-hover:bg-ink transition-colors" />
                Available for work
              </a>
            </Magnetic>
          </div>

          <button
            aria-label="Menu"
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen((s) => !s)}
          >
            <span className={`block h-px w-6 bg-ink transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`block h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-6 bg-ink transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            open ? "max-h-96 mt-3" : "max-h-0"
          }`}
        >
          <div className="panel rounded-3xl p-6 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-2xl font-serif italic border-b border-ink/10 last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
