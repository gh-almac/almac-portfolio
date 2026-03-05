import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getAllProjects } from "../lib/projects";

export default function AllProjects() {
  const navigate = useNavigate();
  const projects = getAllProjects();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bg">
      {/* Minimal nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 lg:px-16 py-5 bg-bg/80 backdrop-blur-md border-b border-stroke/40">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Back
        </button>

        <span className="text-xs text-muted uppercase tracking-[0.3em] hidden sm:block">
          All Work
        </span>

        <div className="relative w-7 h-7 rounded-full">
          <Link to="/">
            <span
              className="absolute inset-0 rounded-full p-[2px]"
              style={{ background: "linear-gradient(90deg, #89aacc 0%, #4e85bf 100%)" }}
            >
              <span className="w-full h-full rounded-full bg-bg flex items-center justify-center">
                <span className="font-display italic text-[11px] text-text-primary leading-none">AM</span>
              </span>
            </span>
          </Link>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-32 pb-24">
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Portfolio</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
            All Work
          </h1>
          <p className="text-base text-muted max-w-lg">
            A collection of projects spanning motion design, digital experiences, editorial design, and brand identity.
          </p>
        </motion.div>

        {/* Project list */}
        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link
                to={`/project/${project.slug}`}
                className="group flex items-center gap-6 p-5 md:p-6 bg-surface/30 hover:bg-surface border border-stroke rounded-2xl transition-colors duration-300"
              >
                {/* Index */}
                <span className="hidden md:block text-xs text-muted/40 tabular-nums w-6 flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Thumbnail */}
                <div className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-xl overflow-hidden border border-stroke">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg md:text-2xl font-medium text-text-primary group-hover:translate-x-1 transition-transform duration-300 mb-1">
                    {project.title}
                  </h2>
                  <p className="text-sm text-muted truncate hidden sm:block">{project.excerpt}</p>
                </div>

                {/* Meta */}
                <div className="hidden lg:flex flex-col items-end gap-1 flex-shrink-0">
                  <span className="text-xs text-muted uppercase tracking-widest">{project.category}</span>
                  <span className="text-xs text-muted/50">{project.client}</span>
                  <span className="text-xs text-muted/40">{project.year}</span>
                </div>

                {/* Tags */}
                <div className="hidden xl:flex flex-wrap gap-1.5 max-w-[180px] flex-shrink-0">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-muted border border-stroke rounded-full px-2 py-0.5 whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-stroke flex items-center justify-center group-hover:bg-text-primary group-hover:text-bg group-hover:border-text-primary transition-all duration-300">
                  <span className="text-xs">↗</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-muted text-sm mb-6">Have a project in mind?</p>
          <a
            href="mailto:hello@alexmacpherson.com"
            className="relative group inline-flex items-center gap-2 rounded-full px-8 py-4 bg-bg border border-stroke text-text-primary hover:scale-105 transition-all duration-300"
          >
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient"
              style={{ zIndex: -1 }}
            />
            <span className="relative z-10">hello@alexmacpherson.com</span>
            <span className="relative z-10 text-xs">↗</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
