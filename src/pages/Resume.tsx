import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const EXPERIENCE = [
  {
    role: "Founder & Creative Director",
    company: "Studio Macpherson",
    period: "2018 — Present",
    location: "Brisbane, AU",
    description:
      "Founded and lead a boutique design studio specialising in brand identity, digital experience, and motion design. Clients span automotive, health, property, and publishing sectors across Australia and Southeast Asia.",
    highlights: [
      "Grew studio from solo practice to a team of six",
      "Delivered 60+ projects across 12 countries",
      "Named in Dezeen's 2024 Hot List for interactive design",
    ],
  },
  {
    role: "Senior Product Designer",
    company: "Atlassian",
    period: "2015 — 2018",
    location: "Sydney, AU",
    description:
      "Led design for Confluence's editor experience — the product's highest-traffic surface. Managed a team of four designers through a full ground-up redesign shipped to 50M+ users.",
    highlights: [
      "Redesigned the core editor, reducing support tickets by 28%",
      "Built and maintained the Confluence Design System",
      "Mentored three junior designers to senior level",
    ],
  },
  {
    role: "UI/UX Designer",
    company: "R/GA Sydney",
    period: "2011 — 2015",
    location: "Sydney, AU",
    description:
      "Designed digital products and campaigns for global brands including Nike, Samsung, and Qantas. Specialised in interactive installations and connected device experiences.",
    highlights: [
      "Nike+ Running app redesign — 4.8★ App Store rating post-launch",
      "Qantas in-flight entertainment interface, deployed on 150+ aircraft",
      "Two Cannes Lions (Gold, Silver) for interactive work",
    ],
  },
  {
    role: "Junior Designer",
    company: "Frost* Collective",
    period: "2008 — 2011",
    location: "Sydney, AU",
    description:
      "Worked across brand identity, wayfinding, and editorial design for cultural and government clients including the Museum of Contemporary Art Australia and Sydney Opera House.",
    highlights: [
      "MCA brand refresh — signage system across 7 floors",
      "Sydney Opera House annual report, 2009–2011",
    ],
  },
];

const SKILLS = [
  {
    category: "Design",
    items: ["Brand Identity", "Motion Design", "UI/UX Design", "Design Systems", "Editorial Design", "Typography"],
  },
  {
    category: "Development",
    items: ["React / TypeScript", "Tailwind CSS", "GSAP / Framer Motion", "WebGL / Three.js", "Node.js", "Figma API"],
  },
  {
    category: "Tools",
    items: ["Figma", "After Effects", "Cinema 4D", "Lottie", "Principle", "Spline"],
  },
  {
    category: "Disciplines",
    items: ["Creative Direction", "Design Strategy", "Client Workshops", "Design Leadership", "Prototyping", "User Research"],
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Design (Visual Communication)",
    institution: "University of Technology Sydney",
    period: "2005 — 2008",
    note: "First Class Honours",
  },
  {
    degree: "Exchange Programme — Graphic Design",
    institution: "Royal College of Art, London",
    period: "2007",
    note: "One semester",
  },
];

const AWARDS = [
  { name: "Dezeen Hot List", context: "Interactive Design", year: "2024" },
  { name: "Cannes Lions Gold", context: "Digital Craft / R/GA", year: "2014" },
  { name: "Cannes Lions Silver", context: "UX / R/GA", year: "2013" },
  { name: "D&AD Pencil", context: "Digital Design", year: "2012" },
  { name: "AGDA Award", context: "Brand Identity", year: "2020, 2022" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function Resume() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bg print:bg-white">
      {/* Nav — hidden on print */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 lg:px-16 py-5 bg-bg/80 backdrop-blur-md border-b border-stroke/40 print:hidden">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Back
        </button>

        <span className="text-xs text-muted uppercase tracking-[0.3em] hidden sm:block">
          Résumé
        </span>

        <div className="flex items-center gap-3">
          <button
            onClick={() => window.print()}
            className="relative group flex items-center gap-2 text-xs sm:text-sm rounded-full px-4 py-2 border border-stroke text-muted hover:text-text-primary hover:border-muted transition-all duration-200"
          >
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient"
              style={{ zIndex: -1 }}
            />
            <span className="relative z-10">Download PDF</span>
            <span className="relative z-10 text-xs">↓</span>
          </button>
          <Link to="/">
            <div className="relative w-7 h-7 rounded-full">
              <span
                className="absolute inset-0 rounded-full p-[2px]"
                style={{ background: "linear-gradient(90deg, #89aacc 0%, #4e85bf 100%)" }}
              >
                <span className="w-full h-full rounded-full bg-bg flex items-center justify-center">
                  <span className="font-display italic text-[11px] text-text-primary leading-none">AM</span>
                </span>
              </span>
            </div>
          </Link>
        </div>
      </nav>

      <div className="max-w-[900px] mx-auto px-6 md:px-10 pt-32 pb-24 print:pt-8 print:px-0">

        {/* Header */}
        <motion.div
          className="mb-14 md:mb-16"
          {...fadeUp}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <p className="text-xs text-muted uppercase tracking-[0.3em] mb-3">Résumé</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display italic leading-[0.9] tracking-tight text-text-primary">
                Alex Macpherson
              </h1>
              <p className="text-lg text-muted mt-3">
                Creative Director & Fullstack Designer
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-sm text-muted md:text-right">
              <a href="mailto:hello@alexmacpherson.com" className="hover:text-text-primary transition-colors">
                hello@alexmacpherson.com
              </a>
              <span>Brisbane, Australia</span>
              <a href="https://alexmacpherson.com" className="hover:text-text-primary transition-colors">
                alexmacpherson.com
              </a>
            </div>
          </div>

          <div className="h-px bg-stroke" />
        </motion.div>

        {/* Summary */}
        <motion.section
          className="mb-14"
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <SectionLabel>Summary</SectionLabel>
          <p className="text-base md:text-lg text-muted leading-[1.8] max-w-2xl">
            Designer and creative director with 18 years of experience across brand identity,
            digital product design, and motion. Founded Studio Macpherson in 2018 after leading
            design at Atlassian and R/GA. Equally comfortable directing creative strategy and
            shipping production code. Based in Brisbane, working globally.
          </p>
        </motion.section>

        {/* Experience */}
        <motion.section
          className="mb-14"
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <SectionLabel>Experience</SectionLabel>
          <div className="space-y-10">
            {EXPERIENCE.map((job, i) => (
              <motion.div
                key={job.company}
                className="grid md:grid-cols-[160px_1fr] gap-4 md:gap-8"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                viewport={{ once: true, margin: "-40px" }}
              >
                {/* Period + location */}
                <div className="md:pt-0.5">
                  <p className="text-xs text-muted tabular-nums">{job.period}</p>
                  <p className="text-xs text-muted/50 mt-0.5">{job.location}</p>
                </div>

                {/* Content */}
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                    <h3 className="text-base font-semibold text-text-primary">{job.role}</h3>
                    <span className="text-sm text-muted">— {job.company}</span>
                  </div>
                  <p className="text-sm text-muted leading-relaxed mb-3">{job.description}</p>
                  <ul className="space-y-1">
                    {job.highlights.map((h) => (
                      <li key={h} className="text-sm text-muted/80 pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-stroke">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          className="mb-14"
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <SectionLabel>Skills</SectionLabel>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SKILLS.map((group) => (
              <div key={group.category}>
                <p className="text-xs text-muted uppercase tracking-widest mb-3">{group.category}</p>
                <ul className="space-y-1.5">
                  {group.items.map((skill) => (
                    <li key={skill} className="text-sm text-text-primary/80">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Education + Awards side by side */}
        <div className="grid md:grid-cols-2 gap-14 mb-14">
          <motion.section
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <SectionLabel>Education</SectionLabel>
            <div className="space-y-6">
              {EDUCATION.map((ed) => (
                <div key={ed.degree}>
                  <p className="text-sm font-medium text-text-primary mb-0.5">{ed.degree}</p>
                  <p className="text-sm text-muted">{ed.institution}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-muted/60">{ed.period}</p>
                    <span className="text-muted/30">·</span>
                    <p className="text-xs text-muted/60">{ed.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <SectionLabel>Recognition</SectionLabel>
            <div className="space-y-3">
              {AWARDS.map((award) => (
                <div key={award.name + award.year} className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="text-sm font-medium text-text-primary">{award.name}</span>
                    <span className="text-sm text-muted"> — {award.context}</span>
                  </div>
                  <span className="text-xs text-muted/50 flex-shrink-0">{award.year}</span>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-stroke flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back
          </button>
          <button
            onClick={() => window.print()}
            className="relative group flex items-center gap-2 text-sm rounded-full px-6 py-3 border border-stroke text-text-primary hover:scale-105 transition-all duration-300"
          >
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient"
              style={{ zIndex: -1 }}
            />
            <span className="relative z-10">Download PDF</span>
            <span className="relative z-10 text-xs">↓</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-8 h-px bg-stroke" />
      <span className="text-xs text-muted uppercase tracking-[0.3em]">{children}</span>
    </div>
  );
}
