import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { motion } from "framer-motion";
import { getPost } from "../lib/posts";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = slug ? getPost(slug) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-6">
        <p className="text-muted text-sm uppercase tracking-widest">Post not found</p>
        <Link
          to="/"
          className="text-sm text-text-primary border border-stroke rounded-full px-6 py-3 hover:bg-surface transition-colors"
        >
          ← Back home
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

        <span className="text-xs text-muted uppercase tracking-[0.3em] hidden sm:block">
          Journal
        </span>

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
        className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      </motion.div>

      {/* Article */}
      <article className="max-w-[720px] mx-auto px-6 md:px-8 -mt-24 relative z-10 pb-24">
        {/* Meta */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Journal</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display italic leading-[1.05] tracking-tight text-text-primary mb-6">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-muted">
            <span>{post.readTime}</span>
            <span className="w-1 h-1 rounded-full bg-muted/50" />
            <span>
              {new Date(post.date).toLocaleDateString("en-AU", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <div className="mt-6 h-px bg-stroke" />
        </motion.div>

        {/* Body */}
        <motion.div
          className="prose-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSlug]}
            components={{
              h1: ({ children }) => (
                <h1 className="text-3xl md:text-4xl font-display italic text-text-primary mt-12 mb-6 leading-tight">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-2xl md:text-3xl font-display italic text-text-primary mt-10 mb-4 leading-tight">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-lg md:text-xl font-semibold text-text-primary mt-8 mb-3">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="text-base text-muted leading-[1.85] mb-6 font-body">
                  {children}
                </p>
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
                <li className="text-base text-muted leading-[1.85] pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-stroke before:font-normal">
                  {children}
                </li>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-stroke pl-6 my-8 text-muted italic">
                  {children}
                </blockquote>
              ),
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
              hr: () => <hr className="border-stroke my-12" />,
              a: ({ href, children }) => (
                <a
                  href={href}
                  className="text-text-primary underline underline-offset-4 decoration-stroke hover:decoration-muted transition-colors"
                  target={href?.startsWith("http") ? "_blank" : undefined}
                  rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {children}
                </a>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </motion.div>

        {/* Footer nav */}
        <motion.div
          className="mt-16 pt-8 border-t border-stroke flex items-center justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back to Journal
          </button>

          <div className="flex items-center gap-2">
            <div className="relative w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75" />
              <span className="relative block w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-sm text-muted">Available for projects</span>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
