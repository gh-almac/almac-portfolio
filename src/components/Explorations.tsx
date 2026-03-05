import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  { id: 1, title: "Celestial Planets", category: "3D Visualization", image: "/explorations/planet.jpg" },
  { id: 2, title: "ASCII Art Study", category: "Generative Art", image: "/explorations/ascii.jpg" },
  { id: 3, title: "Atmospheric Smoke", category: "Visual Effects", image: "/explorations/smoke.jpg" },
  { id: 4, title: "Abstract Cylinder", category: "3D Rendering", image: "/explorations/cylinder.jpg" },
  { id: 5, title: "Organic Waves", category: "Motion Design", image: "/explorations/wave.jpg" },
  { id: 6, title: "Geometric Cubes", category: "3D Composition", image: "/explorations/cubes.jpg" },
];

const leftItems = ITEMS.filter((_, i) => i % 2 === 0);
const rightItems = ITEMS.filter((_, i) => i % 2 !== 0);

interface ExplorationItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export default function Explorations() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<ExplorationItem | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin center content
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false,
      });

      // Left column parallax
      gsap.fromTo(
        leftColRef.current,
        { y: "10vh" },
        {
          y: "-120vh",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      // Right column parallax
      gsap.fromTo(
        rightColRef.current,
        { y: "40vh" },
        {
          y: "-100vh",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Escape key closes lightbox
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <section
        id="explorations"
        ref={sectionRef}
        className="relative min-h-[300vh] bg-bg"
      >
        {/* Layer 1: Pinned center content */}
        <div
          ref={contentRef}
          className="h-screen flex items-center justify-center relative z-10 pointer-events-none"
        >
          <div className="text-center px-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Explorations
              </span>
              <div className="w-8 h-px bg-stroke" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-medium text-text-primary mb-3">
              Visual{" "}
              <em className="font-display italic font-normal">playground</em>
            </h2>
            <p className="text-sm text-muted max-w-sm mx-auto mb-8">
              A space for creative experiments, motion studies, and visual
              explorations.
            </p>
            {/* Dribbble button */}
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex items-center gap-2 rounded-full text-sm px-6 py-3 border border-stroke text-text-primary hover:scale-105 transition-all duration-300 pointer-events-auto"
            >
              <span
                className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient"
                style={{ zIndex: -1 }}
              />
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="#ea4c89"
              >
                <path d="M12 0C5.374 0 0 5.373 0 12c0 6.628 5.374 12 12 12 6.628 0 12-5.372 12-12 0-6.627-5.372-12-12-12zm7.969 5.673a10.14 10.14 0 0 1 2.325 6.355c-.34-.072-3.749-.765-7.186-.33-.077-.187-.148-.379-.23-.57-.209-.506-.437-1.012-.673-1.505 3.787-1.545 5.515-3.765 5.764-3.95zM12 1.892c2.649 0 5.077.976 6.944 2.575-.216.163-1.775 2.244-5.429 3.609C11.748 5.82 9.9 3.888 9.607 3.567A10.13 10.13 0 0 1 12 1.892zM7.717 4.304c.282.305 2.098 2.247 3.843 4.886C6.81 10.298 2.853 10.282 2.43 10.27A10.151 10.151 0 0 1 7.717 4.304zM1.87 12.01v-.264c.41.009 5.063.073 9.835-1.369.275.537.535 1.083.775 1.636-.12.034-.244.067-.362.105C6.79 13.614 4.163 17.74 3.96 18.077A10.108 10.108 0 0 1 1.87 12.01zm10.13 10.102a10.1 10.1 0 0 1-6.267-2.176c.162-.32 2.155-4.165 7.268-5.842.023-.008.043-.016.067-.023a39.33 39.33 0 0 1 1.937 6.994 10.09 10.09 0 0 1-3.005.047zm4.76-1.095a41.156 41.156 0 0 0-1.804-6.642c3.19-.509 5.993.328 6.353.44a10.143 10.143 0 0 1-4.549 6.202z" />
              </svg>
              <span className="relative z-10">View on Dribbble</span>
              <span className="relative z-10 text-xs">↗</span>
            </a>
          </div>
        </div>

        {/* Layer 2: Parallax columns */}
        <div className="absolute inset-0 flex items-start justify-center z-20 pointer-events-none">
          <div className="w-full max-w-[1400px] px-6 grid grid-cols-2 gap-12 md:gap-40">
            {/* Left column */}
            <div ref={leftColRef} className="flex flex-col gap-8 md:gap-12">
              <div className="h-[20vh]" />
              {leftItems.map((item) => (
                <ExplorationCard
                  key={item.id}
                  item={item}
                  onClick={() => setLightbox(item)}
                />
              ))}
            </div>

            {/* Right column */}
            <div ref={rightColRef} className="flex flex-col gap-8 md:gap-12">
              <div className="h-[40vh]" />
              {rightItems.map((item) => (
                <ExplorationCard
                  key={item.id}
                  item={item}
                  onClick={() => setLightbox(item)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full aspect-[16/10] object-cover rounded-2xl"
              />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-text-primary">
                    {lightbox.title}
                  </h3>
                  <p className="text-sm text-muted">{lightbox.category}</p>
                </div>
                <button
                  className="w-10 h-10 rounded-full border border-stroke flex items-center justify-center text-muted hover:text-text-primary hover:border-muted transition-colors"
                  onClick={() => setLightbox(null)}
                >
                  ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ExplorationCard({
  item,
  onClick,
}: {
  item: ExplorationItem;
  onClick: () => void;
}) {
  const rotation = (item.id % 2 === 0 ? 1 : -1) * (1.5 + (item.id % 3));

  return (
    <motion.div
      className="relative aspect-square max-w-[320px] mx-auto cursor-pointer pointer-events-auto"
      style={{ rotate: rotation }}
      whileHover={{ scale: 1.04, rotate: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      onClick={onClick}
    >
      {/* Outer border frame */}
      <div className="absolute -inset-4 rounded-[40px] border border-stroke/40" />

      {/* Image */}
      <div className="relative w-full h-full rounded-3xl overflow-hidden group">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.parentElement!.style.background = "hsl(var(--surface))";
            el.style.display = "none";
          }}
        />

        {/* Blue tint */}
        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />

        {/* Halftone */}
        <div className="absolute inset-0 halftone opacity-20 mix-blend-multiply" />

        {/* Hover reveal */}
        <div className="absolute inset-0 bg-bg/80 opacity-0 group-hover:opacity-100 transition-all duration-400 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
          <p className="text-xs text-muted uppercase tracking-widest">
            {item.category}
          </p>
          <p className="text-sm font-medium text-text-primary">{item.title}</p>
          <div className="mt-2 w-8 h-px accent-gradient" />
        </div>
      </div>
    </motion.div>
  );
}
