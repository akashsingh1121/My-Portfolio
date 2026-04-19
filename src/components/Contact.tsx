import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

const SOCIAL = [
  { label: "GitHub", href: "https://github.com/akashsingh1121", handle: "@akashsingh1121" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akashparihar0/", handle: "/in/akashparihar0" },
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".big-mail .word-inner", {
        yPercent: 110,
        stagger: 0.06,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".big-mail", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={root} className="relative pt-28 md:pt-40 pb-12 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-xs uppercase tracking-[0.3em] text-muted mb-6">/ 04 — Contact</div>

        <h2 className="font-serif italic text-[14vw] md:text-[10vw] leading-[0.95] tracking-[-0.03em] big-mail">
          <span className="overflow-hidden inline-block align-bottom"><span className="word-inner inline-block">let's</span></span>{" "}
          <span className="overflow-hidden inline-block align-bottom"><span className="word-inner inline-block">build</span></span>{" "}
          <span className="overflow-hidden inline-block align-bottom"><span className="word-inner inline-block">something</span></span>{" "}
          <span className="overflow-hidden inline-block align-bottom"><span className="word-inner inline-block text-accent">together.</span></span>
        </h2>

        <div className="mt-16 md:mt-24 grid grid-cols-12 gap-6 md:gap-10">
          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
            }}
            className="col-span-12 md:col-span-7 panel rounded-3xl p-6 md:p-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Your name" placeholder="Jane Doe" />
              <Field label="Email" type="email" placeholder="jane@studio.com" />
            </div>
            <div className="mt-5">
              <Field label="Subject" placeholder="A new project" />
            </div>
            <div className="mt-5">
              <label className="block text-xs uppercase tracking-[0.2em] text-muted mb-2">Message</label>
              <textarea
                rows={5}
                placeholder="Tell me about the project, timeline, and what success looks like…"
                className="w-full bg-transparent border-b border-ink/20 focus:border-ink outline-none py-2 text-base resize-none"
              />
            </div>
            <div className="mt-8 flex items-center justify-between gap-4 flex-wrap">
              <div className="text-xs text-muted">I'll get back within 24h on weekdays.</div>
              <Magnetic>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-between gap-6 rounded-full bg-ink text-bone pl-6 pr-2 py-2 min-w-[220px]"
                >
                  <span className="text-sm uppercase tracking-[0.2em]">
                    {sent ? "Sent ✓" : "Send message"}
                  </span>
                  <span className={`grid place-items-center h-11 w-11 rounded-full bg-accent text-ink transition-transform duration-500 ${sent ? "rotate-45" : "group-hover:rotate-45"}`}>
                    <ArrowUpRight />
                  </span>
                </button>
              </Magnetic>
            </div>
          </form>

          {/* Side info */}
          <div className="col-span-12 md:col-span-5 flex flex-col gap-6">
            <a
              href="mailto:akashsingh4g4h@gmail.com"
              className="panel rounded-3xl p-6 group hover:bg-ink hover:text-bone transition-colors"
              data-cursor="hover"
            >
              <div className="text-xs uppercase tracking-[0.25em] text-muted">Email</div>
              <div className="mt-2 font-serif italic text-3xl md:text-4xl break-all  group-hover:text-accent">akashsin4g4h@gmail.com</div>
            </a>

            <a
              href="tel:+916251577079"
              className="panel rounded-3xl p-6 group hover:bg-ink hover:text-bone transition-colors"
              data-cursor="hover"
            >
              <div className="text-xs uppercase tracking-[0.25em] text-muted">Phone</div>
              <div className="mt-2 font-serif italic text-3xl md:text-4xl group-hover:text-accent">+91 63515 77079</div>
            </a>

            <div className="panel rounded-3xl p-6">
              <div className="text-xs uppercase tracking-[0.25em] text-muted mb-4">Social</div>
              <ul className="divide-y divide-ink/10">
                {SOCIAL.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-3 group"
                      data-cursor="hover"
                    >
                      <span className="text-base">{s.label}</span>
                      <span className="text-sm text-muted group-hover:text-accent transition-colors flex items-center gap-2">
                        {s.handle}
                        <ArrowUpRight />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="panel rounded-3xl p-6 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-muted">Status</div>
                <div className="mt-1 text-base">Open to <span className="font-medium">remote</span> & <span className="font-medium">freelance</span></div>
              </div>
              <span className="relative flex h-3 w-3">
                <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-75" />
                <span className="relative h-3 w-3 rounded-full bg-accent" />
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 border-t border-ink/10 pt-8 pb-2 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-xs text-muted">
          <div>© {new Date().getFullYear()} Akash Parihar — Crafted with HTML, CSS, JavaScript & React.</div>
          <div className="flex items-center gap-4">
            <span>Ahmedabad, IN · UTC+5:30</span>
            <span className="h-1 w-1 rounded-full bg-muted" />
            <a href="#top" className="hover:text-ink transition-colors">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </section>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.2em] text-muted mb-2">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-ink/20 focus:border-ink outline-none py-2 text-base"
      />
    </div>
  );
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
