import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ENTRIES = [
  {
    slug: "future-of-generative-art",
    title: "The Future of Generative Art in 2026",
    image: "/explorations/planet.jpg",
    readTime: "6 min read",
    date: "Feb 13, 2026",
  },
  {
    slug: "designing-next-billion-users",
    title: "Designing for the Next Billion Users",
    image: "/explorations/cubes.jpg",
    readTime: "5 min read",
    date: "Feb 06, 2026",
  },
  {
    slug: "psychology-minimalist-motion",
    title: "The Psychology of Minimalist Motion",
    image: "/explorations/ascii.jpg",
    readTime: "6 min read",
    date: "Feb 03, 2026",
  },
  {
    slug: "mobile-first-design",
    title: "The Importance of Mobile-First Design",
    image: "/explorations/smoke.jpg",
    readTime: "5 min read",
    date: "Jan 31, 2026",
  },
];

export default function Journal() {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24">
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
                Journal
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-medium text-text-primary mb-3">
              Recent{" "}
              <em className="font-display italic font-normal">thoughts</em>
            </h2>
            <p className="text-sm text-muted max-w-sm">
              Reflections on design, technology, and the world at large.
            </p>
          </div>

          <button className="hidden md:inline-flex relative group items-center gap-2 rounded-full text-sm px-6 py-3 border border-stroke text-text-primary hover:scale-105 transition-all duration-300">
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient"
              style={{ zIndex: -1 }}
            />
            <span className="relative z-10">View all</span>
            <span className="relative z-10 text-xs">→</span>
          </button>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-3">
          {ENTRIES.map((entry, i) => (
            <motion.div
              key={entry.slug}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <Link
                to={`/post/${entry.slug}`}
                className="group flex items-center gap-4 sm:gap-6 p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full cursor-pointer transition-colors duration-300"
              >
                {/* Circular image */}
                <div className="relative flex-shrink-0 w-[60px] h-[60px] sm:w-[100px] sm:h-[100px] rounded-full overflow-hidden border border-stroke group-hover:border-muted transition-colors duration-300">
                  <motion.img
                    src={entry.image}
                    alt={entry.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.style.background = "hsl(var(--surface))";
                    }}
                  />
                </div>

                {/* Title */}
                <h3 className="text-base md:text-2xl font-medium text-text-primary group-hover:translate-x-1 transition-transform duration-300 flex-shrink min-w-0">
                  {entry.title}
                </h3>

                {/* Dotted line (desktop) */}
                <div className="hidden md:flex flex-grow h-px bg-stroke/30" />

                {/* Meta */}
                <div className="hidden sm:flex items-center gap-2 text-xs text-muted flex-shrink-0 whitespace-nowrap">
                  <span>{entry.readTime}</span>
                  <span className="w-1 h-1 rounded-full bg-muted" />
                  <span>{entry.date}</span>
                </div>

                {/* Arrow circle */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-stroke flex items-center justify-center group-hover:bg-text-primary group-hover:text-bg group-hover:border-text-primary transition-all duration-300 ml-auto sm:ml-0">
                  <span className="text-xs">↗</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
