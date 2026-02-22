"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ---------- Feature Data ---------- */
const features = [
  {
    title: "Flame-Kissed",
    desc: "Experience the primal dance of fire and flavor. Our wood-fired techniques unlock depths of taste that modern kitchens simply cannot reach.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 2C12 2 12 6 12 8M12 22C12 22 12 18 12 16M5 5C5 5 8 8 10 10M19 19C19 19 16 16 14 14M2 12C2 12 6 12 8 12M22 12C22 12 18 12 16 12M5 19C5 19 8 16 10 14M19 5C19 5 16 8 14 10" strokeLinecap="round" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    color: "burgundy",
  },
  {
    title: "Farm to Fire",
    desc: "We skip the middlemen. By harvesting directly from local growers at dawn, we ensure that every vegetable has the snap of life on your plate.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 22V8M12 8L7 13M12 8L17 13M5 22H19" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="5" r="3" />
      </svg>
    ),
    color: "forest",
  },
  {
    title: "Curated Pairings",
    desc: "Our master sommelier designs each wine flight to elevate your meal from a simple dinner to a sensory journey you'll never forget.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" />
        <path d="M12 15V21M9 21H15" strokeLinecap="round" />
      </svg>
    ),
    color: "mustard",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.8 }}
          className={`group relative p-8 md:p-10 rounded-3xl overflow-hidden transition-all duration-500 bg-cream-dark/5 border border-white/5 hover:border-white/20 shadow-xl`}
    >
      {/* Decorative background glow on hover */}
      <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 bg-mustard" />

      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-white/5 text-mustard group-hover:scale-110 transition-transform duration-500">
        {feature.icon}
      </div>

          <h3 className="text-3xl font-display font-black text-white mb-4 group-hover:text-mustard transition-colors">
        {feature.title}
      </h3>
          <p className="text-white/40 font-body leading-relaxed text-lg">
        {feature.desc}
      </p>

      {/* Learn more link - subtle */}
          <div className="mt-6 flex items-center gap-2 text-xs font-accent font-black uppercase tracking-widest text-mustard opacity-0 group-hover:opacity-100 -translate-x-2.5 group-hover:translate-x-0 transition-all duration-500">
        Explore <span className="text-lg">→</span>
      </div>
    </motion.div>
  );
}

export default function WhyOnTop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgTextX = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-16 md:py-24 bg-burgundy overflow-hidden"
    >
      {/* Moving background text - more subtle */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap opacity-[0.035] select-none pointer-events-none"
        style={{ x: bgTextX }}
      >
        <span className="text-[14rem] md:text-[24rem] font-display font-black text-white leading-none">
          ON TOP · ON TOP · ON TOP · ON TOP
        </span>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header content */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <motion.span
            className="text-xs font-accent font-black uppercase tracking-[0.4em] text-mustard mb-6 block"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            Why We Are On Top
          </motion.span>
          <motion.h2
            className="text-5xl md:text-8xl font-display font-black text-white leading-[1.1]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            A Masterclass in <br />
            <span className="italic text-mustard">Modern Dining.</span>
          </motion.h2>
        </div>

        {/* Feature grid - The "Older" Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
