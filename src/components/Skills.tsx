import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  { name: "HTML & Semantics", level: 95, group: "Core" },
  { name: "CSS / Tailwind", level: 92, group: "Core" },
  { name: "JavaScript", level: 88, group: "Core" },
  { name: "React.js", level: 80,  group: "Frameworks" },
  { name: "PHP", level: 60, group: "Backend" },
  { name: "API Integration", level: 80, group: "Backend" },
  { name: "Responsive Design", level: 95, group: "Design" },
  { name: "WordPress", level: 75, group: "CMS" },
];

const TOOLS = [
  "VS Code", "Git", "GitHub", "Figma", "Vite", "Webpack",
  "Storybook", "Vercel", "Netlify", "Postman", "Notion", "Linear",
];

export default function Skills() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".skill-bar").forEach((el) => {
        const target = Number(el.dataset.level || 0);
        gsap.fromTo(
          el.querySelector(".bar-fill"),
          { width: "0%" },
          {
            width: `${target}%`,
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
        gsap.fromTo(
          el.querySelector(".bar-num"),
          { innerText: 0 },
          {
            innerText: target,
            duration: 1.4,
            ease: "expo.out",
            snap: { innerText: 1 },
            scrollTrigger: { trigger: el, start: "top 85%" },
            onUpdate() {
              const node = el.querySelector(".bar-num") as HTMLElement;
              if (node) node.textContent = Math.round(Number(node.textContent || 0)) + "%";
            },
          }
        );
      });

      gsap.from(".tool-pill", {
        y: 20,
        opacity: 0,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: { trigger: ".tools-row", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={root}
      className="relative py-28 md:py-40 px-6 md:px-10 bg-ink text-bone overflow-hidden"
    >
      {/* abstract grid */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
           style={{ backgroundImage: "linear-gradient(#ECE8E1 1px, transparent 1px), linear-gradient(90deg, #ECE8E1 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-accent/30 blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px] grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-5">
          <div className="text-xs uppercase tracking-[0.3em] text-bone/50 mb-6">/ 02 — Skills & stack</div>
          <h2 className="font-serif italic text-5xl md:text-7xl leading-[1]">
            The toolkit<br />I reach for.
          </h2>
          <p className="mt-8 max-w-md text-bone/70 leading-relaxed">
            A curated set of tools sharpened over the last 1+ year. I lean React-first,
            keep markup semantic, and treat motion as a first-class citizen rather than decoration.
          </p>

          <div className="mt-10 panel rounded-3xl p-5 text-ink">
            <div className="text-xs uppercase tracking-[0.25em] text-muted">Currently learning</div>
            <div className="mt-2 font-serif italic text-2xl">WebGL · Three.js · Rust 🦀</div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 space-y-5">
          {SKILLS.map((s) => (
            <div key={s.name} className="skill-bar" data-level={s.level}>
              <div className="flex items-baseline justify-between mb-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-bone/40">[{s.group}]</span>
                  <span className="text-base md:text-lg">{s.name}</span>
                </div>
                <span className="bar-num font-mono text-sm text-accent">0%</span>
              </div>
              <div className="h-px w-full bg-bone/15 relative overflow-hidden">
                <div
                  className="bar-fill absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-accent-2"
                  style={{ height: "2px", top: "-0.5px" }}
                />
              </div>
            </div>
          ))}

          <div className="tools-row mt-12 flex flex-wrap gap-2">
            {TOOLS.map((t) => (
              <span
                key={t}
                className="tool-pill rounded-full border border-bone/20 px-4 py-2 text-sm text-bone/80 hover:bg-bone hover:text-ink transition-colors cursor-default"
                data-cursor="hover"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
