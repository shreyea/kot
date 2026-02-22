"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";

/* ── INTRO CURTAIN ── */
function IntroCurtain({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-200 flex items-center justify-center bg-cream"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-8">
          <span className="font-display text-3xl font-light tracking-wide" style={{ color: "#1A1C1B" }}>
            The Kitchen <span className="italic" style={{ color: "#70B897" }}>On Top</span>
          </span>
        </div>
        <motion.div className="w-20 h-px overflow-hidden" style={{ background: "rgba(112,184,151,0.3)" }}>
          <motion.div
            className="h-full"
            style={{ background: "#70B897" }}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            onAnimationComplete={() => setTimeout(onDone, 300)}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ── HERO ── */
export default function Hero({ onMenuClick }: { onMenuClick?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [entered, setEntered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  useEffect(() => {
    if (!loading) {
      const t = setTimeout(() => setEntered(true), 100);
      return () => clearTimeout(t);
    }
  }, [loading]);

  const ease = [0.76, 0, 0.24, 1] as const;

  return (
    <>
      <AnimatePresence>
        {loading && <IntroCurtain onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <section
        ref={containerRef}
        className="relative h-screen flex items-end overflow-hidden bg-black"
      >
        {/* ── Background Image ── */}
        <motion.div className="absolute inset-0 z-0" style={{ scale: bgScale }}>
          <motion.div
            className="w-full h-full bg-center bg-cover"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')" }}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={!loading ? { opacity: 0.7, scale: 1 } : { opacity: 0 }}
            transition={{ duration: 1.5, ease }}
          />
        </motion.div>

        {/* ── Atmospheric gradient — soft from left/bottom ── */}
        <div className="absolute inset-0 z-1 bg-linear-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 z-1 bg-linear-to-t from-black/60 via-transparent to-black/10" />

        {/* ── LEFT-ALIGNED CONTENT ── */}
        <motion.div
          className="relative z-10 w-full px-8 md:px-20 lg:px-28 pb-14 md:pb-20 flex flex-col gap-4 max-w-3xl"
          style={{ y: textY, opacity }}
        >
          {/* Eyebrow */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={entered ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease }}
          >
            <div className="w-8 h-px" style={{ background: "#70B897" }} />
            <span className="text-[11px] font-accent font-semibold uppercase tracking-[0.35em]" style={{ color: "#70B897" }}>
              Elevated Rooftop Dining
            </span>
          </motion.div>

          {/* ── Brand Title — lighter, elegant ── */}
          <div>
            {/* THE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={entered ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease }}
            >
              <span className="text-xl sm:text-2xl md:text-3xl font-display font-light uppercase tracking-[0.5em] block mb-2" style={{ color: "#F2D43D" }}>
                THE
              </span>
            </motion.div>

            {/* KITCHEN */}
            <motion.div
              className="flex"
              initial={{ opacity: 0, y: 40 }}
              animate={entered ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.9, ease }}
            >
              {"KITCHEN".split("").map((char, i) => (
                <span
                  key={i}
                  style={{
                    color: i === 0 ? "#E24A5D" : [3, 6].includes(i) ? "#ffffff" : [1, 4].includes(i) ? "#70B897" : "rgba(242,212,61,0.85)",
                  }}
                  className="text-[2.5rem] xs:text-[3rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] font-display font-bold leading-[0.85] tracking-tight"
                >
                  {char}
                </span>
              ))}
            </motion.div>

            {/* ON TOP */}
            <motion.div
              className="flex items-baseline gap-3 md:gap-5 mt-1"
              initial={{ opacity: 0, y: 40 }}
              animate={entered ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.9, ease }}
            >
              <span className="text-[2rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] font-display italic font-light leading-none" style={{ color: "#F2D43D" }}>
                On
              </span>
              <div className="flex">
                <span className="text-[3rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] font-display font-bold leading-[0.85] tracking-tight text-white">T</span>
                <span className="text-[3rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] font-display font-bold leading-[0.85] tracking-tight" style={{ color: "#70B897" }}>O</span>
                <span className="text-[3rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] font-display font-bold leading-[0.85] tracking-tight" style={{ color: "#E24A5D" }}>P</span>
              </div>
            </motion.div>
          </div>

          {/* Tagline */}
          <motion.p
            className="text-sm md:text-base max-w-sm font-body leading-relaxed font-light" style={{ color: "rgba(255,255,255,0.4)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease }}
          >
            The city&apos;s most vibrant flavors alongside breathtaking views.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex gap-3 mt-1"
            initial={{ opacity: 0, y: 20 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8, ease }}
          >
            <button
              onClick={onMenuClick}
              className="px-10 py-3.5 font-accent font-bold uppercase text-[11px] tracking-widest transition-all duration-300 rounded-full cursor-pointer hover:opacity-90 active:scale-[0.97]"
              style={{ background: "#70B897", color: "#1A1C1B" }}
            >
              View Our Menu
            </button>
            <a
              href="#reservation"
              className="px-8 py-3.5 border border-white/20 font-accent font-semibold uppercase text-[10px] tracking-widest hover:bg-white/10 transition-all duration-300 rounded-full" style={{ color: "rgba(255,255,255,0.55)" }}
            >
              Reserve a Table
            </a>
          </motion.div>
        </motion.div>

        {/* ── Scroll Indicator ── */}
        <motion.div
          className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={entered ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 1 }}
        >
          <span className="text-[9px] font-accent font-semibold uppercase tracking-widest text-white/15">
            Scroll
          </span>
          <div className="w-px h-14 bg-white/10 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{ background: "rgba(112,184,151,0.45)" }}
              animate={{ height: ["0%", "100%", "0%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>
    </>
  );
}
