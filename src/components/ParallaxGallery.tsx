"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useInView } from "react-intersection-observer";

const images = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=80",
    alt: "Ambiance",
    label: "01",
    subtitle: "The Mood",
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&q=80",
    alt: "Signature pizza",
    label: "02",
    subtitle: "Signature Dishes",
  },
  {
    src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1000&q=80",
    alt: "Plating",
    label: "03",
    subtitle: "Culinary Art",
  },
  {
    src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1000&q=80",
    alt: "Dessert",
    label: "04",
    subtitle: "Sweet Endnote",
  },
];

function GalleryCard({ item, index }: { item: typeof images[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const smoothY = useSpring(y, { stiffness: 40, damping: 20 });

  return (
    <motion.div
      ref={cardRef}
      className={`relative w-full aspect-4/5 rounded-3xl overflow-hidden group mb-8 lg:mb-0 ${index % 2 === 0 ? "lg:mt-20" : ""}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 1 }}
    >
      <motion.div style={{ y: smoothY }} className="w-full h-full scale-110">
        <img src={item.src} alt={item.alt} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-t from-burgundy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-8 left-8 text-white opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-500">
        <span className="text-xs font-accent font-black tracking-widest uppercase mb-2 block text-mustard">{item.label}</span>
        <h4 className="text-2xl font-display font-black">{item.subtitle}</h4>
      </div>
    </motion.div>
  );
}

export default function ParallaxGallery() {
  return (
    <section id="gallery" className="relative py-16 md:py-24 bg-forest overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-xl">
            <span className="text-xs font-accent font-black uppercase tracking-[0.4em] text-sage mb-6 block">The Gallery</span>
            <h2 className="text-5xl md:text-7xl font-display font-black text-white leading-tight">
              A Glimpse of the <span className="italic text-mustard">Sublime.</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-sm mb-4 font-body leading-relaxed">
            Witness the passion that goes into every frame of the Kitchen On Top experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {images.map((item, i) => (
            <GalleryCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
