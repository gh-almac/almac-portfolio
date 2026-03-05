import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const NAV_LINKS = ["Home", "Work", "Resume"];

// Links that scroll to a section id vs navigate to a route
const SECTION_IDS: Record<string, string> = {
  Home: "hero",
  Work: "works",
};

const ROUTES: Record<string, string> = {
  Resume: "/resume",
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [logoHovered, setLogoHovered] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (link: string) => {
    setActive(link);
    if (ROUTES[link]) {
      navigate(ROUTES[link]);
    } else if (SECTION_IDS[link]) {
      const el = document.getElementById(SECTION_IDS[link]);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <motion.div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      >
        {/* Logo */}
        <motion.button
          className="relative w-9 h-9 rounded-full flex items-center justify-center"
          onHoverStart={() => setLogoHovered(true)}
          onHoverEnd={() => setLogoHovered(false)}
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          onClick={() => handleNavClick("Home")}
        >
          <span
            className="absolute inset-0 rounded-full p-[2px]"
            style={{
              background: logoHovered
                ? "linear-gradient(270deg, #89aacc 0%, #4e85bf 100%)"
                : "linear-gradient(90deg, #89aacc 0%, #4e85bf 100%)",
              transition: "background 0.3s ease",
            }}
          >
            <span className="w-full h-full rounded-full bg-bg flex items-center justify-center">
              <span className="font-display italic text-[13px] text-text-primary leading-none">
                AM
              </span>
            </span>
          </span>
        </motion.button>

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Nav links */}
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            onClick={() => handleNavClick(link)}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-200 ${
              active === link
                ? "text-text-primary bg-stroke/50"
                : "text-muted hover:text-text-primary hover:bg-stroke/50"
            }`}
          >
            {link}
          </button>
        ))}

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Say hi button */}
        <a
          href="mailto:hello@alexmacpherson.com"
          className="relative text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-text-primary group"
        >
          <span
            className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: "linear-gradient(90deg, #89aacc 0%, #4e85bf 100%)",
              zIndex: -1,
            }}
          />
          <span className="relative bg-surface rounded-full px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-md flex items-center gap-1">
            Say hi <span className="text-xs">↗</span>
          </span>
        </a>
      </motion.div>
    </div>
  );
}
