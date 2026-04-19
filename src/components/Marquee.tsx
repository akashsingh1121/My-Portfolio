const items = [
  "Available for work",
  "HTML · CSS · JavaScript",
  "React · PHP · APIs",
  "Frontend Development",
  "Open to remote roles",
  "Let's build together",
  "Responsive · Clean · Fast",
];

export default function Marquee() {
  return (
    <section className="relative py-10 md:py-14 border-y border-ink/10 bg-ink text-bone overflow-hidden">
      <div className="fade-edges">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
          {[...items, ...items, ...items].map((t, i) => (
            <div key={i} className="flex items-center gap-12 text-3xl md:text-5xl font-serif italic">
              <span>{t}</span>
              <span className="inline-block h-2 w-2 rounded-full bg-accent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
