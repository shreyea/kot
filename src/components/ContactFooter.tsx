"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function ContactFooter() {
    const { ref } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <footer id="contact" ref={ref} className="relative bg-[#1A1C1B] text-cream">
            {/* Main Content */}
            <div className="container mx-auto px-6 py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">

                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex flex-col select-none mb-6">
                            <div className="flex items-center gap-1">
                                <span className="text-[10px] font-display font-black text-mustard uppercase tracking-tighter">the</span>
                                <div className="flex">
                                    <span className="font-display font-black text-xl leading-none text-cream">k</span>
                                    <span className="font-display font-black text-xl leading-none text-burgundy">i</span>
                                    <span className="font-display font-black text-xl leading-none text-cream">t</span>
                                    <span className="font-display font-black text-xl leading-none text-burgundy">c</span>
                                    <span className="font-display font-black text-xl leading-none text-cream">h</span>
                                    <span className="font-display font-black text-xl leading-none text-burgundy">e</span>
                                    <span className="font-display font-black text-xl leading-none text-cream">n</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4 -mt-0.5">
                                <span className="font-display font-bold italic text-xs text-mustard">on</span>
                                <span className="font-display font-black text-xs text-terracotta uppercase tracking-widest">top</span>
                            </div>
                        </div>
                        <p className="text-sm text-white/30 font-body leading-relaxed max-w-60">
                            Elevated rooftop dining with a view that matches the flavor.
                        </p>
                    </div>

                    {/* Address */}
                    <div>
                        <h4 className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-mustard mb-5">Visit</h4>
                        <p className="text-sm font-body text-white/50 leading-loose">
                            123 Flavor Street<br />
                            Skyline Penthouse<br />
                            New York, NY 10001
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-mustard mb-5">Contact</h4>
                        <div className="flex flex-col gap-2">
                            <a href="mailto:hello@kitchenontop.com" className="text-sm font-body text-white/50 hover:text-mustard transition-colors">hello@kitchenontop.com</a>
                            <a href="tel:+12125550199" className="text-sm font-body text-white/50 hover:text-mustard transition-colors">(212) 555-0199</a>
                        </div>
                        <div className="mt-6">
                            <h4 className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-mustard mb-3">Hours</h4>
                            <p className="text-sm font-body text-white/50 leading-loose">
                                Mon–Thu: 5 PM – 11 PM<br />
                                Fri–Sat: 12 PM – 1 AM<br />
                                Sun: 11 AM – 9 PM
                            </p>
                        </div>
                    </div>

                    {/* Reserve + Social */}
                    <div>
                        <h4 className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-mustard mb-5">Reserve</h4>
                        <a href="#" className="inline-block px-8 py-3 bg-burgundy text-white font-accent font-black uppercase text-[10px] tracking-widest hover:bg-burgundy-dark transition-all duration-300 rounded-full mb-8">
                            Book a Table
                        </a>
                        <h4 className="text-[10px] font-accent font-black uppercase tracking-[0.3em] text-mustard mb-4">Follow</h4>
                        <div className="flex gap-6">
                            {["Instagram", "TikTok", "Yelp"].map(s => (
                                <a key={s} href="#" className="text-[10px] font-accent font-black uppercase tracking-[0.15em] text-white/30 hover:text-mustard transition-colors">{s}</a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5">
                <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <span className="text-[10px] font-accent font-black uppercase tracking-[0.2em] text-white/20">© 2026 Kitchen On Top</span>
                    <a href="#" className="text-[10px] font-accent font-black uppercase tracking-[0.2em] text-white/20 hover:text-white/50 transition-colors">Privacy Policy</a>
                </div>
            </div>
        </footer>
    );
}
