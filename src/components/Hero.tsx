import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Magnetic from "./Magnetic";

const ROLES = ["Frontend Developer", "UI/UX Enthusiast", "React Developer", "Interface Engineer"];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLDivElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState("");

  // Intro reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".hero-line span", { yPercent: 110 });
      gsap.set(".hero-meta", { y: 24, opacity: 0 });
      gsap.set(".hero-cta", { y: 16, opacity: 0 });
      gsap.set(".profile-card", { y: 30, opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(".hero-line span", {
        yPercent: 0,
        duration: 1.2,
        stagger: 0.08,
      })
        .to(".hero-meta", { y: 0, opacity: 1, duration: 0.9 }, "-=0.7")
        .to(".hero-cta", { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }, "-=0.6")
        .to(".profile-card", { y: 0, opacity: 1, duration: 1.2 }, "-=0.8");
    }, root);
    return () => ctx.revert();
  }, []);

  // Parallax blob with mouse
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      gsap.to(blob.current, { x, y, duration: 1.2, ease: "power3.out" });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Typing effect
  useEffect(() => {
    const word = ROLES[roleIdx];
    let i = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (!deleting) {
        i++;
        setTyped(word.slice(0, i));
        if (i === word.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, 70);
      } else {
        i--;
        setTyped(word.slice(0, i));
        if (i === 0) {
          setRoleIdx((r) => (r + 1) % ROLES.length);
          return;
        }
        timer = setTimeout(tick, 35);
      }
    };
    timer = setTimeout(tick, 200);
    return () => clearTimeout(timer);
  }, [roleIdx]);

  return (
    <section
      id="top"
      ref={root}
      className="relative min-h-[100svh] pt-24 sm:pt-32 md:pt-40 pb-16 px-5 sm:px-6 md:px-10 overflow-hidden"
    >
      {/* Background art */}
      <div
        ref={blob}
        className="absolute -right-20 sm:-right-40 top-10 md:top-10 w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] md:w-[680px] md:h-[680px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #FF5B2E 0%, #F2C744 40%, transparent 70%)",
          filter: "blur(40px)",
          opacity: 0.45,
        }}
      />

      <div className="relative mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left content - 7 cols */}
        <div className="lg:col-span-7">
          {/* Top label row */}
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-muted mb-6 sm:mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse flex-shrink-0" />
            <span>Available for freelance & full-time</span>
          </div>

          {/* Headline
              Mobile:  clamp(2.6rem, 12vw, 4rem)  → never blows out the viewport
              Tablet:  ~7vw
              Desktop: 6rem fixed
          */}
          <h1
            className="font-medium tracking-[-0.04em] leading-[0.9]"
            style={{ fontSize: "clamp(2.6rem, 12vw, 6rem)" }}
          >
            <span className="hero-line overflow-hidden block">
              <span className="block">Creating</span>
            </span>
            <span className="hero-line overflow-hidden block">
              <span className="block">
                <em className="font-serif italic font-normal text-accent pr-2 sm:pr-3">
                  Digital
                </em>
                Experiences
              </span>
            </span>
          </h1>

          {/* Meta row */}
          <div className="mt-7 sm:mt-10">
            <p className="hero-meta max-w-xl text-sm sm:text-base md:text-lg text-ink/75 leading-relaxed">
              Hi, I'm{" "}
              <span className="text-ink font-medium">Akash Parihar</span> — a
              frontend developer with{" "}
              <span className="text-ink font-medium">2+ year</span> of
              experience building beautiful, performant web interfaces with a
              focus on user experience and clean code.
            </p>

            {/* Typing badge — constrained width so it never overflows */}
            <div className="hero-meta mt-5 sm:mt-6 inline-flex items-center gap-2 sm:gap-3 font-mono text-xs sm:text-sm text-ink/80 panel rounded-full px-3 sm:px-4 py-2 max-w-full overflow-hidden">
              <span className="text-accent flex-shrink-0">{">"}</span>
              <span className="flex-shrink-0">current:</span>
              <span className="text-ink truncate">{typed}</span>
              <span className="inline-block w-[1px] h-4 bg-ink animate-pulse flex-shrink-0" />
            </div>
          </div>

          {/* CTA buttons
              - On xs screens they stack and go full-width
              - On sm+ they sit side-by-side with a natural width
          */}
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <Magnetic>
              <a
                href="#work"
                className="hero-cta group inline-flex items-center justify-between gap-4 sm:gap-6 rounded-full bg-ink text-bone pl-5 sm:pl-6 pr-2 py-2 w-full sm:w-64 md:w-72"
              >
                <span className="text-xs sm:text-sm uppercase tracking-[0.2em]">
                  View My Work
                </span>
                <span className="grid place-items-center h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-accent text-ink transition-transform duration-500 group-hover:rotate-45 flex-shrink-0">
                  <ArrowUpRight />
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="hero-cta group inline-flex items-center justify-between gap-4 sm:gap-6 rounded-full border border-ink/15 pl-5 sm:pl-6 pr-2 py-2 w-full sm:w-64 md:w-72 hover:border-ink transition-colors"
              >
                <span className="text-xs sm:text-sm uppercase tracking-[0.2em]">
                  Get In Touch
                </span>
                <span className="grid place-items-center h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-ink text-bone transition-transform duration-500 group-hover:rotate-45 flex-shrink-0">
                  <ArrowUpRight />
                </span>
              </a>
            </Magnetic>
          </div>

          {/* Stats row — always 3 cols but font scales down on xs */}
          <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-6 md:gap-10 border-t border-ink/10 pt-6 sm:pt-8">
            {[
              { k: "1+", v: "Years Exp." },
              { k: "6+", v: "Projects" },
              { k: "100%", v: "Client Sat." },
            ].map((s) => (
              <div key={s.v} className="hero-meta">
                <div className="font-serif text-3xl sm:text-4xl md:text-5xl text-accent">
                  {s.k}
                </div>
                <div className="mt-1 sm:mt-2 text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-muted">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right content - 5 cols - Abstract Visual (desktop only) */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="profile-card relative h-[500px] w-full flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Main floating code card */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-ink rounded-2xl shadow-2xl overflow-hidden border border-white/10 rotate-[-4deg] animate-floating-main">
                <div className="p-4 border-b border-white/5 flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                  <div className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                  <div className="w-2 h-2 rounded-full bg-[#27C93F]" />
                </div>
                <div className="p-4 font-mono text-[10px] leading-relaxed text-bone/40">
                  <div className="text-accent">const</div>{" "}
                  <div className="text-bone inline">developer</div> = {"{"}
                  <div className="pl-4">
                    name: <span className="text-amber-200">'Akash'</span>,
                  </div>
                  <div className="pl-4">
                    role: <span className="text-amber-200">'Frontend'</span>,
                  </div>
                  <div className="pl-4 text-accent">
                    passion:{" "}
                    <span className="text-amber-200">'Awwwards'</span>,
                  </div>
                  <div className="pl-4 text-bone/60">
                    status:{" "}
                    <span className="text-[#27C93F]">'Available'</span>
                  </div>
                  {"};"}
                  <div className="mt-4 text-accent">while</div> (learning){" "}
                  {"{"}
                  <div className="pl-4">build(future);</div>
                  {"}"}
                </div>
                <div className="absolute bottom-4 right-4 opacity-20">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
              </div>

              {/* Decorative Circle */}
              <div className="absolute top-1/4 right-0 w-32 h-32 rounded-full border border-accent/30 rotate-12 animate-[spin_10s_linear_infinite]" />

              {/* Floating tech badges */}
              <div className="absolute top-10 right-10 px-4 py-2 bg-bone border border-ink/10 rounded-full text-xs font-mono tracking-tighter shadow-lg animate-[float_4s_ease-in-out_infinite]">
                REACT.JS
              </div>
              <div className="absolute bottom-20 left-10 px-4 py-2 bg-bone border border-ink/10 rounded-full text-xs font-mono tracking-tighter shadow-lg animate-[float_5s_ease-in-out_infinite_1s]">
                JAVASCRIPT
              </div>
              <div className="absolute top-1/2 -left-4 px-4 py-2 bg-accent rounded-full text-xs font-mono font-bold text-bone shadow-lg animate-pulse">
                SCROLL_DOWN
              </div>

              {/* Abstract lines */}
              <div className="absolute top-0 right-1/4 w-[1px] h-32 bg-gradient-to-b from-transparent via-accent/40 to-transparent" />
              <div className="absolute bottom-1/4 right-1/3 w-20 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

              {/* Secondary glass card */}
              <div className="absolute right-4 bottom-1/4 w-40 h-40 bg-bone/30 backdrop-blur-md border border-white/20 rounded-2xl rotate-[8deg] animate-floating-glass p-4 flex flex-col justify-end">
                <div className="text-[10px] font-mono text-ink/40 uppercase tracking-widest mb-1">
                  Location
                </div>
                <div className="text-xs font-bold text-ink">Ahmedabad, IN</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue - mobile only */}
        <div className="col-span-1 mt-8 sm:mt-12 flex items-center justify-center lg:hidden">
          <div className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted">
            <span>Scroll</span>
            <span className="relative h-10 w-px bg-ink/30 overflow-hidden">
              <span className="absolute top-0 left-0 h-4 w-px bg-ink animate-[scrollCue_1.6s_ease-in-out_infinite]" />
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollCue {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(250%); }
        }
        .animate-floating-main {
          animation: floatMain 6s ease-in-out infinite;
        }
        .animate-floating-glass {
          animation: floatGlass 7s ease-in-out infinite 0.5s;
        }
        @keyframes floatMain {
          0%, 100% { transform: translate(-50%, -50%) translateY(0) rotate(-4deg); }
          50% { transform: translate(-50%, -50%) translateY(-20px) rotate(-2deg); }
        }
        @keyframes floatGlass {
          0%, 100% { transform: translateY(0) rotate(8deg); }
          50% { transform: translateY(-15px) rotate(10deg); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 17L17 7M17 7H8M17 7V16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}