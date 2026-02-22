"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

/* ── Colors ── */
const C = {
    ruby: "#E24A5D",
    teal: "#70B897",
    gold: "#F2D43D",
    mint: "#AEE0CE",
    offWhite: "#F5F5F5",
    dark: "#1A1C1B",
};

export default function ReservationSection() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    const ease = [0.76, 0, 0.24, 1] as const;

    return (
        <section
            id="reservation"
            ref={ref}
            className="relative py-20 md:py-28 overflow-hidden bg-[#fafafa]"
        >
            {/* Background accents - Soft and calming */}
            <div
                className="absolute top-0 right-0 w-[60vw] h-[60vw] rounded-full blur-[180px] -translate-y-1/3 translate-x-1/4 pointer-events-none opacity-40"
                style={{ background: `${C.teal}15` }}
            />
            <div
                className="absolute bottom-0 left-0 w-[50vw] h-[50vw] rounded-full blur-[160px] translate-y-1/3 -translate-x-1/4 pointer-events-none opacity-30"
                style={{ background: `${C.gold}10` }}
            />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
                    
                    {/* ── Left — Invitation & Info ── */}
                    <div className="max-w-xl text-center lg:text-left">
                        <motion.span
                            className="text-[10px] font-accent font-bold uppercase tracking-[0.4em] mb-4 block"
                            style={{ color: C.ruby }}
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8, ease }}
                        >
                            Secure Your Spot
                        </motion.span>

                        <motion.h2
                            className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-8"
                            style={{ color: C.dark }}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1, duration: 0.8, ease }}
                        >
                            Dine Under the <br />
                            <span className="italic" style={{ color: C.teal }}>
                                Stars.
                            </span>
                        </motion.h2>

                        <motion.p
                            className="font-body text-base md:text-lg leading-relaxed mb-12"
                            style={{ color: `${C.dark}70` }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2, duration: 0.8, ease }}
                        >
                            Experience the city from above. For the most intimate service, 
                            we prioritize reservations made via phone. Our team 
                            will help you select the perfect table.
                        </motion.p>

                        <motion.div
                            className="flex flex-col sm:flex-row items-center lg:items-start gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.35, duration: 0.8 }}
                        >
                            <a 
                                href="tel:+919876543210"
                                className="group relative inline-flex items-center gap-3 bg-[#1A1C1B] text-white px-8 py-4 rounded-full overflow-hidden transition-all hover:pr-10 hover:shadow-xl hover:shadow-[#1A1C1B]/20 active:scale-[0.98]"
                            >
                                <span className="relative z-10 font-accent font-bold uppercase text-xs tracking-widest">Call to Reserve</span>
                                <span className="relative z-10 w-px h-4 bg-white/20" />
                                <span className="relative z-10 font-display font-bold text-lg">+91 98765 43210</span>
                                <div className="absolute inset-0 bg-[#E24A5D] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                            </a>
                        </motion.div>
                         <p className="mt-4 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                            Open daily from 5 PM — Late
                        </p>
                    </div>

                    {/* ── Right — Visual Feature (Replaces Form) ── */}
                    <motion.div
                        className="relative w-full max-w-lg aspect-square lg:aspect-4/5 rounded-3xl overflow-hidden shadow-2xl bg-[#E8E6E1]"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.2, duration: 1, type: "spring", bounce: 0.4 }}
                    >
                         {/* Image with overlay */}
                         <div className="absolute inset-0 bg-gray-200">
                            <Image 
                                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop" 
                                alt="Dining Experience" 
                                fill
                                className="object-cover scale-110"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                         </div>

                         {/* Text on Image */}
                         <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 text-white">
                             <div className="w-12 h-1 bg-[#F2D43D] mb-6" />
                             <h3 className="font-display font-medium text-3xl leading-tight mb-2">
                                 "The best rooftop view in the city, paired with flavors I can't forget."
                             </h3>
                             <p className="font-accent text-xs uppercase tracking-widest opacity-80 mt-4">
                                 — Food & Wine Magazine
                             </p>
                         </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
