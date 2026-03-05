import { motion } from "framer-motion";

const STATS = [
  {
    number: "20+",
    label: "Years Experience",
    sublabel: "In the web design industry field.",
    colSpan: "",
  },
  {
    number: "95+",
    label: "Projects Done",
    sublabel: "Around worldwide in last five years.",
    colSpan: "",
  },
  {
    number: "200%",
    label: "Satisfied Clients",
    sublabel: "With a great experience and results.",
    colSpan: "sm:col-span-2 lg:col-span-1",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Stats &amp; Facts
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-medium text-text-primary mb-3">
            Making an{" "}
            <em className="font-display italic font-normal">impact</em>
          </h2>
          <p className="text-sm text-muted max-w-lg">
            Numbers that speak louder than words. A decade of crafting digital
            experiences that resonate, convert, and leave a lasting impression
            on users and businesses alike.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className={`bg-surface border border-stroke rounded-3xl p-8 ${stat.colSpan}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="text-6xl sm:text-7xl md:text-8xl font-medium tracking-tighter text-text-primary mb-6 leading-none">
                {stat.number}
              </div>
              <div className="h-px bg-stroke mb-6" />
              <div>
                <p className="text-xl md:text-2xl font-bold text-text-primary mb-1">
                  {stat.label}
                </p>
                <p className="text-sm text-muted">{stat.sublabel}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
