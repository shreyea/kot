"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

/* ── Dish Data (Bestsellers) ── */
const dishes = [
  {
    id: 1,
    name: "Ex Girlfriend",
    sub: "Pocket Paneer Tikka",
    price: 359,
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80",
  },
  {
    id: 2,
    name: "Mumbai Ka Don Kon",
    sub: "Crunchy Prawns Koliwada",
    price: 399,
    tag: "Chef's Pick",
    image:
      "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600&q=80",
  },
  {
    id: 3,
    name: "Butter Chicken Fry",
    sub: "Burnt Garlic Chilli Fry",
    price: 399,
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80",
  },
  {
    id: 4,
    name: "Espresso Martini",
    sub: "Vodka & Fresh Espresso",
    price: 599,
    tag: "Signature",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",
  },
];

/* ── Card Component ── */
function DishCard({
  dish,
  index,
}: {
  dish: (typeof dishes)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
      className="group relative flex flex-col items-center w-full"
    >
      {/* Card Body */}
      <div className="relative w-full bg-[#1A1C1B] rounded-3xl pt-32 pb-8 px-6 flex flex-col items-center text-center transition-all duration-500 hover:shadow-2xl hover:shadow-[#1A1C1B]/20 border border-transparent hover:border-[#70B897]/20 group-hover:-translate-y-2">
        {/* Tag Badge */}
        {dish.tag && (
          <span className="absolute top-4 right-4 text-[9px] font-accent font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#E24A5D] text-white shadow-lg shadow-red-900/20 z-10">
            {dish.tag}
          </span>
        )}

        {/* Floating Plate Image */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-40 h-40 md:w-44 md:h-44">
          <div className="relative w-full h-full rounded-full overflow-hidden ring-[6px] ring-[#F5F5F5] shadow-xl group-hover:scale-110 transition-transform duration-700 ease-in-out">
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:rotate-6"
              sizes="(max-width: 768px) 160px, 176px"
            />
             {/* Glow effect behind plate */}
             <div className="absolute inset-0 rounded-full bg-black/10 shadow-inner pointer-events-none" />
          </div>
        </div>

        {/* Text Content */}
        <h3 className="text-white font-display text-xl md:text-2xl font-bold mb-1.5 group-hover:text-[#70B897] transition-colors duration-300">
          {dish.name}
        </h3>
        <p className="text-white/40 text-xs font-accent tracking-widest uppercase mb-6 line-clamp-1">
          {dish.sub}
        </p>

        {/* Price + Action */}
        <div className="w-full flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
          <div className="flex flex-col items-start">
             <span className="text-[10px] font-accent text-white/30 uppercase tracking-wider">Price</span>
             <span className="text-[#F2D43D] font-display font-bold text-xl">
               ₹{dish.price}
             </span>
          </div>
          
          <button
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#E24A5D] hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label={`Order ${dish.name}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main Section ── */
export default function MenuSection({
  onOpenMenu,
}: {
  onOpenMenu?: () => void;
}) {
  return (
    <section className="relative py-20 md:py-28 bg-[#F5F5F5] overflow-hidden" id="menu">
      {/* Decorative Background */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-[#1A1C1B]/10 to-transparent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#70B897]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-40 -left-20 w-72 h-72 bg-[#E24A5D]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 pb-4">
          <div className="max-w-xl ">
            <motion.span
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-accent font-bold uppercase tracking-[0.3em] text-[#E24A5D] mb-3 block"
            >
              Curated Favorites
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold text-[#1A1C1B] leading-[1.1]"
            >
              Chef&apos;s <span className="italic text-[#70B897]">Selection</span>
            </motion.h2>
          </div>

          {onOpenMenu && (
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              onClick={onOpenMenu}
              className="px-8 py-3.5 border border-[#1A1C1B]/10 hover:border-[#1A1C1B] bg-transparent hover:bg-[#1A1C1B] text-[#E24A5D] hover:text-white rounded-full text-[10px] font-accent font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
            >
              View Full Menu
            </motion.button>
          )}
        </div>

        {/* ── Grid Layout (4 items) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-24 mt-12">
          {dishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
