import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const PROJECTS = [
  {
    slug: "automotive-motion",
    title: "Automotive Motion",
    image: "/projects/planet.jpg",
    gradient:
      "from-violet-500 via-fuchsia-400/60 via-indigo-500/60 to-transparent",
    span: "md:col-span-7",
  },
  {
    slug: "urban-architecture",
    title: "Urban Architecture",
    image: "/projects/cylinder.jpg",
    gradient: "from-sky-500 via-blue-400/60 to-transparent",
    span: "md:col-span-5",
  },
  {
    slug: "human-perspective",
    title: "Human Perspective",
    image: "/projects/ascii.jpg",
    gradient:
      "from-emerald-500 via-emerald-300/60 via-teal-500/60 to-transparent",
    span: "md:col-span-5",
  },
  {
    slug: "brand-identity",
    title: "Brand Identity",
    image: "/projects/smoke.jpg",
    gradient:
      "from-amber-500 via-amber-300/60 via-orange-500/60 to-transparent",
    span: "md:col-span-7",
  },
];

export default function Works() {
  return (
    <section id="works" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Selected Work
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-medium text-text-primary mb-3">
              Featured{" "}
              <em className="font-display italic font-normal">projects</em>
            </h2>
            <p className="text-sm text-muted max-w-sm">
              A selection of projects I&apos;ve worked on, from concept to
              launch.
            </p>
          </div>

          {/* View all button */}
          <Link
            to="/projects"
            className="hidden md:inline-flex relative group items-center gap-2 rounded-full text-sm px-6 py-3 border border-stroke text-text-primary hover:scale-105 transition-all duration-300"
          >
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient"
              style={{ zIndex: -1 }}
            />
            <span className="relative z-10">View all work</span>
            <span className="relative z-10 text-xs">→</span>
          </Link>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6" style={{ gridAutoRows: "360px" }}>
          {PROJECTS.map((project, i) => (
            <Link key={project.slug} to={`/project/${project.slug}`} className={`${project.span} aspect-[4/3] md:aspect-auto`}>
            <motion.div
              className="relative group w-full h-full bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-50px" }}
            >
              {/* Background image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />

              {/* Gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-60`}
              />

              {/* Halftone overlay */}
              <div className="absolute inset-0 halftone opacity-20 mix-blend-multiply" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-lg" />

              {/* Hover label */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="relative">
                  {/* Animated gradient border */}
                  <span
                    className="absolute inset-[-2px] rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #89aacc, #4e85bf, #89aacc)",
                      backgroundSize: "200% 200%",
                      animation: "gradient-shift 3s ease infinite",
                    }}
                  />
                  <span className="relative flex items-center gap-2 bg-white text-bg rounded-full px-6 py-3 text-sm font-medium">
                    View —{" "}
                    <em className="font-display italic">{project.title}</em>
                  </span>
                </div>
              </div>

              {/* Default label */}
              <div className="absolute bottom-5 left-5 right-5 group-hover:opacity-0 transition-opacity duration-300">
                <p className="text-sm text-text-primary/70 uppercase tracking-widest font-medium">
                  {project.title}
                </p>
              </div>
            </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
