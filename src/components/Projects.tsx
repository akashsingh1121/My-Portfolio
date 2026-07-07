import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  id: string;
  title: string;
  year: string;
  role: string;
  desc: string;
  long: string;
  tech: string[];
  hue: string;
  shape: "wave" | "grid" | "orb" | "stripes";
  image: string;
  link: string;
};

const project: Project[] = [
  {
    id: "p1",
    title: "Ramen Kuraku",
    year: "2024",
    role: "Frontend Developer",
    desc: "Modern restaurant website for authentic Japanese cuisine.",
    long: "Ramen Kuraku is a modern restaurant website designed to showcase authentic Japanese cuisine and attract dine-in customers. I worked as a frontend developer, building responsive pages using HTML, CSS, and JavaScript. Focused on creating a clean UI, engaging food presentation, and smooth navigation across devices. Implemented layout optimizations to enhance user experience and site performance.",
    tech: ["HTML", "CSS", "JavaScript", "Responsive"],
    hue: "linear-gradient(135deg, #FF5B2E, #F2C744)",
    shape: "wave",
    image: "/public/ramen.png",
    link: "https://ramenkuraku.com/",
  },
  {
    id: "p2",
    title: "Ara'lyn's Boutique",
    year: "2024",
    role: "Full Stack Developer",
    desc: "Premium online Boutique store with luxurious UX.",
    long: "Ara'lyn's Boutique is a handcrafted crochet eCommerce website built using WordPress, WooCommerce, Elementor, ACF, HTML, CSS, JavaScript, and PHP. Developed a fully responsive online store with custom product pages, shopping cart, secure checkout, and event management features. Implemented dynamic content using Advanced Custom Fields (ACF), optimized performance, and enhanced the user experience with a modern, user-friendly design. Focused on creating a visually appealing, SEO-friendly, and easy-to-manage platform for showcasing and selling handmade crochet products.",
    tech: ["Wordpress", "HTML", "CSS", "JavaScript", "PHP", "Woocommerce"],
    hue: "linear-gradient(135deg, #1a365d, #2d5a87)",
    shape: "grid",
    image: "/public/aralynsboutique.jpg",
    link: "https://aralynsboutique.com/",
  },
  {
    id: "p3",
    title: "ViewZen Jewellery",
    year: "2024",
    role: "Frontend Developer",
    desc: "Premium online jewellery store with luxurious UX.",
    long: "ViewZen Jewellery is a premium online jewellery store designed to showcase and sell high-end collections with a luxurious user experience. I developed the frontend using HTML, CSS, and JavaScript, and integrated APIs for dynamic product listing and filtering. Built responsive product listing and detail pages with features like image zoom, metal/stone filters, and smooth UI transitions.",
    tech: ["HTML", "CSS", "JavaScript", "API Integration"],
    hue: "linear-gradient(135deg, #ECE8E1, #d4c5a9)",
    shape: "orb",
    image: "./viewzen.png",
    link: "http://viewzen.com/",
  },
  {
    id: "p4",
    title: "Jireh Academy",
    year: "2025",
    role: "Full Stack Developer",
    desc: "Nonprofit organization website with smooth animations.",
    long: "Designed and developed a modern, mobile-first website for Jireh Academy of Excellence, a nonprofit organization dedicated to youth empowerment, financial literacy, and community education. Implemented smooth animations, hover effects, and transitions throughout the site including floating navigation, card hover states, interactive goal lists, and scroll-triggered elements for enhanced user engagement. Built a complete website structure including Home, About Us, Programs, Resources, Testimonials, Contact, and Terms & Conditions pages.",
    tech: ["HTML", "CSS", "JavaScript", "Wordpress", "Animations"],
    hue: "linear-gradient(135deg, #F2C744, #FF5B2E)",
    shape: "stripes",
    image: "./jirehacademy.png",
    link: "https://jirehacademy.org/",
  },
  {
    id: "p5",
    title: "Next Chapter Credit Solutions",
    year: "2025",
    role: "Full Stack Developer",
    desc: "Credit education and coaching platform with professional UI.",
    long: "Built a fully responsive credit education and coaching platform using HTML/CSS and vanilla JavaScript, featuring a professional navy blue and gold color scheme with smooth animations and modern UI components. Developed five comprehensive pages (Home, Services, Resources, Contact, Student Loan Services) with advanced features including hero video integration, auto-sliding partner carousel, and hamburger navigation menu for mobile devices Implemented interactive elements such as animated service cards with hover effects,validated intake forms with conditional logic, scripture inspiration section, and Calendly booking integration for client consultations.",
    tech: ["HTML", "CSS", "JavaScript", "Wordpress","Animations"],
    hue: "linear-gradient(135deg, #F2C744, #FF5B2E)",
    shape: "stripes",
    image: "./nextchaptercredit.png",
    link: "https://nextchaptercredit.solutions/",
  },
  {
    id: "p6",
    title: "Frame IN Motion",
    year: "2025",
    role: "Full Stack Developer",
    desc: "Professional multimedia production company website.",
     long: "Designed and developed a sleek, cinematic website for Frame in Motion, a professional multimedia production company specializing in videography, sound production, weddings, funerals, real estate media, and events. The site features a dark-cinema themed design with subtle animation effects, smooth scroll sections, and responsive layout optimized for mobile and desktop. Built comprehensive service showcase sections highlighting videography, sound production, weddings, memorials, real estate, and corporate events with professional equipment listings and fast turnaround messaging.",
    tech: ["HTML", "CSS", "JavaScript", "Animations", "Responsive", "Wordpress"],
    hue: "linear-gradient(135deg, #F2C744, #FF5B2E)",
    shape: "stripes",
    image: "./frameinmotion.png",
    link: "https://frameinmotion.media/",
  },
];

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-row").forEach((row) => {
        gsap.from(row, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 85%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <section id="work" ref={root} className="relative py-28 md:py-40 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-muted mb-6">/ 03 — Selected work</div>
            <h2 className="font-serif italic text-5xl md:text-7xl leading-[1]">
              Recent things<br />I've shipped.
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">
            A selection of projects from the last year. Click any project to see the full details.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-8">
          {project.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setOpen(p)}
              data-cursor="hover"
              className={`project-card project-row text-left group relative overflow-hidden rounded-3xl bg-ink/5 border border-ink/10 hover:border-ink/30 transition-colors ${
                i % 3 === 0 ? "col-span-12 md:col-span-6" : i % 3 === 1 ? "col-span-12 md:col-span-6" : "col-span-12 md:col-span-6"
              }`}
            >
              <div className="aspect-[16/11] relative overflow-hidden">
                <div className="preview absolute inset-0" >
                  <img src={p.image} alt="" />
                  {/* <ProjectArt shape={p.shape} /> */}
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="rounded-full bg-bone/90 backdrop-blur px-3 py-1 text-xs font-mono">{p.year}</span>
                  <span className="rounded-full bg-bone/90 backdrop-blur px-3 py-1 text-xs">{p.role}</span>
                </div>
                <div className="absolute bottom-4 right-4 grid place-items-center h-12 w-12 rounded-full bg-bone text-ink translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <ArrowUpRight />
                </div>
              </div>
              <div className="p-6 md:p-8 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-serif text-3xl md:text-4xl">{p.title}</h3>
                  <p className="mt-2 text-ink/70 max-w-md">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="text-xs font-mono text-muted">/ {t}</span>
                    ))}
                  </div>
                </div>
                <span className="font-mono text-xs text-muted shrink-0">0{i + 1}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="#contact" className="inline-flex items-center gap-3 font-serif italic text-2xl underline underline-offset-8 decoration-ink/30 hover:decoration-accent">
            Let's work together
            <ArrowUpRight />
          </a>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}

function ProjectArt({ shape }: { shape: Project["shape"] }) {
  if (shape === "wave") {
    return (
      <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full opacity-90">
        <path d="M0 280 Q150 180 300 280 T600 280 V400 H0 Z" fill="#0E0E0E" opacity="0.18" />
        <path d="M0 320 Q150 220 300 320 T600 320 V400 H0 Z" fill="#0E0E0E" opacity="0.25" />
        <circle cx="450" cy="120" r="60" fill="#ECE8E1" opacity="0.95" />
        <text x="40" y="80" fill="#0E0E0E" fontFamily="Instrument Serif" fontStyle="italic" fontSize="46">ramen</text>
      </svg>
    );
  }
  if (shape === "grid") {
    return (
      <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full">
        <defs>
          <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0 H0 V40" stroke="#ECE8E1" strokeOpacity="0.12" fill="none" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill="url(#g)" />
        <rect x="60" y="120" width="180" height="20" rx="4" fill="#FF5B2E" />
        <rect x="60" y="160" width="120" height="14" rx="4" fill="#ECE8E1" opacity="0.7" />
        <rect x="60" y="190" width="240" height="14" rx="4" fill="#ECE8E1" opacity="0.4" />
        <rect x="320" y="80" width="220" height="240" rx="14" fill="#ECE8E1" opacity="0.08" stroke="#ECE8E1" strokeOpacity="0.2" />
        <polyline points="340,260 380,200 420,230 460,160 500,180 530,140" stroke="#F2C744" strokeWidth="3" fill="none" />
      </svg>
    );
  }
  if (shape === "orb") {
    return (
      <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full">
        <circle cx="300" cy="200" r="150" fill="#0E0E0E" opacity="0.1" />
        <circle cx="300" cy="200" r="100" fill="#0E0E0E" opacity="0.18" />
        <circle cx="300" cy="200" r="60" fill="#FF5B2E" />
        <text x="300" y="370" textAnchor="middle" fill="#0E0E0E" fontFamily="Instrument Serif" fontStyle="italic" fontSize="32">jewellery</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full">
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={i * 44} y="0" width="22" height="400" fill="#0E0E0E" opacity={i % 2 ? 0.08 : 0.16} />
      ))}
      <circle cx="300" cy="200" r="80" fill="#ECE8E1" />
      <circle cx="300" cy="200" r="30" fill="#0E0E0E" />
    </svg>
  );
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".modal-back", { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(
        ".modal-panel",
        { y: 60, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "expo.out" }
      );
      gsap.from(".modal-stagger > *", {
        y: 20, opacity: 0, stagger: 0.06, ease: "power3.out", duration: 0.7, delay: 0.15,
      });
    }, ref);
    return () => ctx.revert();
  }, [project]);

  if (!project) return null;

  return (
    <div ref={ref} className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4 md:p-8 ">
      <div className="modal-back absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} />
      <div className="modal-panel relative w-full max-w-4xl max-h-[80vh] overflow-y-auto no-scrollbar rounded-3xl bg-bone border border-ink/10 shadow-2xl">
        <div className="aspect-[16/8] relative overflow-hidden" style={{ background: project.hue }}>
           <img src={project.image} alt="" />
          {/* <ProjectArt shape={project.shape} /> */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 grid place-items-center h-11 w-11 rounded-full bg-bone text-ink hover:bg-ink hover:text-bone transition-colors"
            data-cursor="hover"
          >
            ✕
          </button>
        </div>
        <div className="modal-stagger p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted">
            <span>{project.year}</span><span>·</span><span>{project.role}</span>
          </div>
          <h3 className="mt-3 font-serif text-4xl md:text-6xl">{project.title}</h3>
          <p className="mt-6 max-w-2xl text-lg text-ink/80 leading-relaxed">{project.long}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="rounded-full border border-ink/15 px-3 py-1.5 text-sm">{t}</span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink text-bone px-5 py-3 text-sm">Visit live <ArrowUpRight /></a>
          </div>
        </div>
      </div>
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
