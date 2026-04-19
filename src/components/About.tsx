import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal paragraph words
      const words = gsap.utils.toArray<HTMLElement>(".about-word");
      gsap.fromTo(
        words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-copy",
            start: "top 75%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );

      // Image parallax
      gsap.to(".about-image-inner", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-image",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Sticky-ish portrait shapes
      gsap.fromTo(
        ".about-shape",
        { rotate: 0 },
        {
          rotate: 360,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const paragraph =
    "Hi, I'm Akash Parihar — a passionate Frontend Developer with 1+ year of experience building modern, responsive websites and web applications. I specialize in creating clean, performant user interfaces using HTML, CSS, JavaScript, Wordpress, and React. I love turning complex problems into simple, beautiful solutions that provide great user experiences.";

  return (
    <section
      id="about"
      ref={root}
      className="relative py-28 md:py-40 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1400px] grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-4">
          <div className="sticky top-32">
            <div className="text-xs uppercase tracking-[0.3em] text-muted mb-6">/ 01 — About</div>
            <h2 className="font-serif italic text-5xl md:text-6xl leading-[1] text-ink">
              Crafting <span className="text-accent">beautiful</span><br />digital solutions.
            </h2>

            {/* Portrait card */}
            <div className="about-image relative mt-10 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl bg-ink/5">
              <div className="about-image-inner absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ink to-ink-2">
                <img
                  src="./image21.jpeg"
                  alt="Akash Parihar"
                  className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-bone">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] opacity-70">Akash Parihar</div>
                  <div className="font-serif italic text-xl">Frontend dev</div>
                </div>
                <span className="h-2 w-2 rounded-full bg-accent" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-8 md:pl-10 mt-22">
          <p className="about-copy text-2xl md:text-4xl leading-[1.25] tracking-[-0.01em]">
            {paragraph.split(" ").map((w, i) => (
              <span key={i} className="about-word inline-block mr-[0.25em]">
                {w}
              </span>
            ))}
          </p>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Experience",
                items: [
                  ["2024 — Now", "Freelance Frontend Dev"],
                  ["2023 — 2024", "Frontend Developer"],
                  ["2022 — 2023", "Web Development Training"],
                ],
              },
              {
                title: "Stats",
                items: [
                  ["2+ Years", "Professional Experience"],
                  ["6+ Projects", "Successfully Delivered"],
                  ["25 Years", "Young & Passionate"],
                ],
              },
            ].map((c) => (
              <div key={c.title} className="panel rounded-3xl p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-muted mb-4">{c.title}</div>
                <ul className="divide-y divide-ink/10">
                  {c.items.map(([y, t]) => (
                    <li key={t} className="py-3 flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs text-muted">{y}</span>
                      <span className="text-right text-sm">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
