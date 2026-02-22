"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";

/* ── feature data ── */
const features = [
  {
    title: "Crafted with Love",
    desc: "Each recipe has been perfected over decades. Our chefs pour their hearts into every detail — from the sear to the final garnish.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path
          d="M24 42s-16-9.5-16-21a10.3 10.3 0 0 1 16-8.6A10.3 10.3 0 0 1 40 21c0 11.5-16 21-16 21Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Atmosphere Like No Other",
    desc: "Warm lighting, curated playlists, and spaces designed for extraordinary conversations. Not just dinner — it's an evening to remember.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M24 4v4M24 40v4M4 24h4M40 24h4M10 10l2.8 2.8M35.2 35.2l2.8 2.8M38 10l-2.8 2.8M12.8 35.2 10 38"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Live Music Nights",
    desc: "Every Friday and Saturday, enjoy live jazz and acoustic sets while you dine. The perfect soundtrack to extraordinary food.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path
          d="M18 40V14l20-6v26"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="40" r="4" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="34" cy="34" r="4" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    title: "Unforgettable Moments",
    desc: "From proposals to private celebrations, Kitchen On Top is where life's biggest moments meet the finest dishes.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path
          d="m24 4 5.1 15.7H46l-13.6 9.9 5.2 15.8L24 35.5 10.4 45.4l5.2-15.8L2 19.7h16.9L24 4Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

/* ── individual feature card ── */
function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="relative p-8 md:p-10 rounded-2xl border border-forest/10 hover:border-forest/20 bg-white hover:bg-white backdrop-blur-sm transition-all duration-500 group shadow-sm hover:shadow-lg"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
    >
      {/* Icon */}
      <motion.div
        className="text-terracotta mb-6 group-hover:scale-110 transition-transform duration-500"
        whileHover={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 0.5 }}
      >
        {feature.icon}
      </motion.div>

      {/* Number */}
      <span className="text-forest/6 text-7xl font-display font-black absolute top-4 right-6 select-none pointer-events-none">
        0{index + 1}
      </span>

      <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-3 relative z-10">
        {feature.title}
      </h3>
      <p className="text-foreground/45 text-sm md:text-base font-body leading-relaxed relative z-10">
        {feature.desc}
      </p>
    </motion.div>
  );
}

/* ── main section ── */
export default function ColorTransitions() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);
  const { ref: titleRef, inView: titleInView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-cream overflow-hidden"
    >
      {/* Moving background text */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none select-none"
        style={{ y: bgY }}
      >
        <span className="text-[8rem] md:text-[14rem] font-display font-black text-forest/4 leading-none">
          KITCHEN ON TOP · KITCHEN ON TOP ·
        </span>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-12 md:mb-16">
          <motion.span
            className="text-[11px] font-accent font-bold tracking-[0.25em] uppercase text-terracotta block mb-3"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            The Experience
          </motion.span>
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            More Than a <span className="text-terracotta italic">Meal</span>
          </motion.h2>
          <motion.p
            className="mt-4 text-foreground/40 text-sm md:text-base max-w-lg mx-auto font-body leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            Every visit is an experience — from the first note of music to the
            last bite of dessert.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
