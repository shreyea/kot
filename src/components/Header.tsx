"use client";

import { useState } from "react";
import {
    motion,
    useMotionValueEvent,
    useScroll,
    AnimatePresence,
} from "framer-motion";

export default function Header({ onMenuClick }: { onMenuClick?: () => void }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

    const navItems = [
        { label: "Home", href: "#" },
        { label: "Menu", href: "#menu", action: onMenuClick },
        { label: "About", href: "#about" },
        { label: "Gallery", href: "#gallery" },
        { label: "Reserve", href: "#reservation" },
    ];

    return (
        <>
            <motion.header
                className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16"
                animate={{
                    height: scrolled ? 80 : 100,
                    backgroundColor: scrolled
                        ? "rgba(255,250,244,0.95)"
                        : "rgba(255,250,244,0)",
                    backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
                    borderBottom: scrolled
                        ? "1px solid rgba(107,29,42,0.05)"
                        : "1px solid transparent",
                }}
                transition={{ duration: 0.5, ease: "circOut" }}
            >
                {/* Logo - lowercase multi-color brand styling */}
                <motion.a
                    href="#"
                    className="flex flex-col select-none group"
                    animate={{ scale: scrolled ? 0.9 : 1 }}
                >
                    <div className="flex items-center gap-1">
                        <span className="text-[10px] font-display font-black text-mustard uppercase tracking-tighter -mb-1">the</span>
                        <div className="flex">
                            <span className="font-display font-black text-xl leading-none text-forest">k</span>
                            <span className="font-display font-black text-xl leading-none text-burgundy">i</span>
                            <span className="font-display font-black text-xl leading-none text-forest">t</span>
                            <span className="font-display font-black text-xl leading-none text-burgundy">c</span>
                            <span className="font-display font-black text-xl leading-none text-forest">h</span>
                            <span className="font-display font-black text-xl leading-none text-burgundy">e</span>
                            <span className="font-display font-black text-xl leading-none text-forest">n</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4 -mt-0.5">
                        <span className="font-display font-bold italic text-xs text-mustard">on</span>
                        <span className="font-display font-black text-xs text-terracotta uppercase tracking-widest">top</span>
                    </div>
                </motion.a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.action ? undefined : item.href}
                            onClick={item.action ? (e: React.MouseEvent) => { e.preventDefault(); item.action?.(); } : undefined}
                            className={`relative py-2 text-[10px] font-accent font-black tracking-[0.3em] uppercase transition-all duration-300 group cursor-pointer ${scrolled ? "text-foreground" : "text-[#F5F5F5]"}`}
                        >
                            <span className={`transition-opacity ${scrolled ? "opacity-60 group-hover:opacity-100 group-hover:text-terracotta" : "opacity-80 group-hover:opacity-100 group-hover:text-mustard"}`}>
                                {item.label}
                            </span>
                            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 ${scrolled ? "bg-terracotta" : "bg-mustard"} group-hover:w-full transition-all duration-500 rounded-full`} />
                        </a>
                    ))}
                </nav>

                {/* Action Button */}
                <div className="flex items-center gap-8">
                    <a
                        href="#reservation"
                        className={`hidden md:inline-block px-8 py-3 bg-burgundy text-white font-accent font-black text-[10px] tracking-widest uppercase hover:bg-burgundy-dark transition-all duration-300 rounded-full shadow-xl shadow-burgundy/10`}
                    >
                        Reservation
                    </a>

                    {/* Minimal Hamburger */}
                    <button
                        className="w-10 h-10 flex flex-col items-end justify-center gap-1.5 cursor-pointer"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Menu"
                    >
                        <motion.span
                            className={`w-8 h-0.5 rounded-full transition-colors duration-300 ${scrolled ? "bg-foreground" : "bg-[#F5F5F5]"}`}
                            animate={mobileOpen ? { rotate: 45, y: 4, width: "100%", backgroundColor: "#1A1C1B" } : { rotate: 0, y: 0, width: "80%" }}
                        />
                        <motion.span
                            className={`w-8 h-0.5 rounded-full transition-colors duration-300 ${scrolled ? "bg-foreground" : "bg-[#F5F5F5]"}`}
                            animate={mobileOpen ? { rotate: -45, y: -4, width: "100%", backgroundColor: "#1A1C1B" } : { rotate: 0, y: 0, width: "60%" }}
                        />
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                        />
                        {/* Drawer */}
                        <motion.div
                            className="fixed top-0 right-0 bottom-0 z-60 w-[75vw] max-w-sm bg-cream shadow-2xl flex flex-col items-center justify-center gap-12 border-l border-burgundy/10"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        >
                            <button
                                className="absolute top-8 right-8 text-4xl font-light text-burgundy hover:rotate-90 transition-transform duration-300"
                                onClick={() => setMobileOpen(false)}
                            >
                                ×
                            </button>
                            <div className="flex flex-col items-center gap-6">
                            {navItems.map((item, i) => (
                                <motion.a
                                    key={item.label}
                                    href={item.action ? undefined : item.href}
                                    className="text-4xl font-display font-black text-foreground/80 hover:text-burgundy transition-all cursor-pointer"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    onClick={() => {
                                        setMobileOpen(false);
                                        if (item.action) item.action();
                                    }}
                                >
                                    {item.label}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>                    </>                )}
            </AnimatePresence>
        </>
    );
}
