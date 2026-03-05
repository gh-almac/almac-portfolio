import { useEffect, useRef } from "react";
import Hls from "hls.js";
import { gsap } from "gsap";
import { motion } from "framer-motion";

const HLS_SRC =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const SOCIAL_LINKS = [
  { label: "X", href: "https://x.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "GitHub", href: "https://github.com" },
];

const MARQUEE_TEXT = "BUILDING THE FUTURE • ";
const REPEAT = 10;

export default function Contact() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  /* ─── HLS ─── */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(HLS_SRC);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_SRC;
    }
  }, []);

  /* ─── GSAP Marquee ─── */
  useEffect(() => {
    if (!marqueeRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden">
      {/* Background video (flipped) */}
      <div className="absolute left-0 right-0 h-[500px] overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2"
          style={{ transform: "translate(-50%, -50%) scaleY(-1)" }}
        />
        {/* Heavy overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden mb-12 md:mb-16">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap will-change-transform"
          style={{ width: "max-content" }}
        >
          {Array.from({ length: REPEAT * 2 }).map((_, i) => (
            <span
              key={i}
              className="text-5xl md:text-7xl lg:text-8xl font-display italic text-text-primary/10 flex-shrink-0"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>

      {/* CTA content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 mb-16 md:mb-20">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Get in touch
            </span>
            <div className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-medium text-text-primary mb-4">
            Let&apos;s{" "}
            <em className="font-display italic font-normal">work together</em>
          </h2>
          <p className="text-sm text-muted max-w-md mx-auto mb-10">
            Have a project in mind? I&apos;m always open to new ideas and
            collaborations.
          </p>

          {/* Email button */}
          <motion.a
            href="mailto:hello@alexmacpherson.com"
            className="relative group inline-flex items-center gap-2 rounded-full px-8 py-4 bg-bg border-2 border-stroke text-text-primary hover:scale-105 transition-all duration-300"
            whileTap={{ scale: 0.97 }}
          >
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient"
              style={{ zIndex: -1 }}
            />
            <span className="relative z-10">hello@alexmacpherson.com</span>
            <span className="relative z-10 text-xs">↗</span>
          </motion.a>
        </motion.div>
      </div>

      {/* Footer bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="border-t border-stroke pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social links */}
          <div className="flex items-center gap-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-text-primary hover:-translate-y-0.5 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Availability indicator */}
          <div className="flex items-center gap-2">
            <div className="relative w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75" />
              <span className="relative block w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-sm text-muted">Available for projects</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 text-center">
          <p className="text-xs text-muted/50">
            © {new Date().getFullYear()} Alex Macpherson. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
