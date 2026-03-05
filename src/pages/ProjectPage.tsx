import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { motion } from "framer-motion";
import { getProject, getAllProjects } from "../lib/projects";

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = slug ? getProject(slug) : null;

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-6">
        <p className="text-muted text-sm uppercase tracking-widest">Project not found</p>
        <Link
          to="/projects"
          className="text-sm text-text-primary border border-stroke rounded-full px-6 py-3 hover:bg-surface transition-colors"
        >
          ← All work
        </Link>
      </div>
    );
  }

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

        <Link
          to="/projects"
          className="text-xs text-muted uppercase tracking-[0.3em] hidden sm:block hover:text-text-primary transition-colors"
        >
          All Work
        </Link>

        <div className="flex items-center gap-2">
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
        </div>
      </nav>

      {/* Hero */}
      <motion.div
        className="relative w-full h-[55vh] md:h-[70vh] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-50`} />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 lg:px-16 -mt-32 relative z-10 pb-24">
        {/* Header */}
        <motion.div
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">{project.category}</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display italic leading-[0.95] tracking-tight text-text-primary mb-8">
            {project.title}
          </h1>

          {/* Project meta grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-b border-stroke">
            <div>
              <p className="text-xs text-muted uppercase tracking-widest mb-1">Client</p>
              <p className="text-sm text-text-primary font-medium">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-widest mb-1">Year</p>
              <p className="text-sm text-text-primary font-medium">{project.year}</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-widest mb-1">Category</p>
              <p className="text-sm text-text-primary font-medium">{project.category}</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-widest mb-2">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-muted border border-stroke rounded-full px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Excerpt */}
          <p className="text-lg md:text-xl text-muted leading-relaxed mt-8 max-w-2xl">
            {project.excerpt}
          </p>
        </motion.div>

        {/* Two-column layout on desktop */}
        <div className="md:grid md:grid-cols-[1fr_320px] md:gap-16">
          {/* Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeSlug]}
              components={{
                h2: ({ children }) => (
                  <h2 className="text-2xl md:text-3xl font-display italic text-text-primary mt-12 mb-5 leading-tight">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-lg font-semibold text-text-primary mt-8 mb-3">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-base text-muted leading-[1.85] mb-6">{children}</p>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-text-primary">{children}</strong>
                ),
                em: ({ children }) => (
                  <em className="font-display italic text-text-primary/90">{children}</em>
                ),
                ul: ({ children }) => (
                  <ul className="mb-6 space-y-2 list-none pl-0">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="mb-6 space-y-2 list-decimal pl-5 text-muted">{children}</ol>
                ),
                li: ({ children }) => (
                  <li className="text-base text-muted leading-[1.85] pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-stroke">
                    {children}
                  </li>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-2 border-stroke pl-6 my-8 text-muted italic">
                    {children}
                  </blockquote>
                ),
                hr: () => <hr className="border-stroke my-12" />,
                code: ({ children, className }) => {
                  const isBlock = className?.includes("language-");
                  return isBlock ? (
                    <code className="block bg-surface border border-stroke rounded-xl px-5 py-4 text-sm text-text-primary font-mono overflow-x-auto mb-6 leading-relaxed">
                      {children}
                    </code>
                  ) : (
                    <code className="bg-surface border border-stroke rounded px-1.5 py-0.5 text-sm text-text-primary font-mono">
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => <div className="my-6">{children}</div>,
              }}
            >
              {project.content}
            </ReactMarkdown>
          </motion.div>

          {/* Sidebar */}
          <motion.aside
            className="hidden md:block mt-12 md:mt-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="sticky top-28 space-y-8">
              {/* Project image */}
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-stroke">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CTA */}
              <div className="bg-surface border border-stroke rounded-2xl p-6">
                <p className="text-sm text-muted mb-4 leading-relaxed">
                  Interested in working together on something similar?
                </p>
                <a
                  href="mailto:hello@alexmacpherson.com"
                  className="relative group w-full flex items-center justify-center gap-2 rounded-full text-sm px-5 py-3 bg-text-primary text-bg hover:scale-[1.02] transition-all duration-300"
                >
                  Get in touch ↗
                </a>
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Prev / Next navigation */}
        {(prevProject || nextProject) && (
          <motion.div
            className="mt-20 pt-10 border-t border-stroke grid grid-cols-1 sm:grid-cols-2 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {prevProject ? (
              <Link
                to={`/project/${prevProject.slug}`}
                className="group flex flex-col gap-2 p-6 bg-surface border border-stroke rounded-2xl hover:border-muted transition-colors"
              >
                <span className="text-xs text-muted uppercase tracking-widest flex items-center gap-2">
                  <span className="group-hover:-translate-x-1 transition-transform">←</span>
                  Previous
                </span>
                <span className="text-base font-medium text-text-primary">{prevProject.title}</span>
                <span className="text-xs text-muted">{prevProject.category}</span>
              </Link>
            ) : (
              <div />
            )}
            {nextProject ? (
              <Link
                to={`/project/${nextProject.slug}`}
                className="group flex flex-col gap-2 p-6 bg-surface border border-stroke rounded-2xl hover:border-muted transition-colors text-right"
              >
                <span className="text-xs text-muted uppercase tracking-widest flex items-center justify-end gap-2">
                  Next
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
                <span className="text-base font-medium text-text-primary">{nextProject.title}</span>
                <span className="text-xs text-muted">{nextProject.category}</span>
              </Link>
            ) : (
              <div />
            )}
          </motion.div>
        )}

        {/* Footer nav */}
        <div className="mt-16 pt-8 border-t border-stroke flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back
          </button>
          <div className="flex items-center gap-2">
            <div className="relative w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75" />
              <span className="relative block w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-sm text-muted">Available for projects</span>
          </div>
        </div>
      </div>
    </div>
  );
}
