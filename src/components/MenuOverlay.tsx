"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { stopLenis, startLenis } from "@/hooks/useLenis";

/* ── Types ── */
type DietType = "veg" | "nonveg";

interface Dish {
    name: string;
    desc: string;
    price: number;
    diet: DietType;
    spicy?: number;
    img?: string;
    tag?: string;
}

interface Category {
    id: string;
    label: string;
    subtitle?: string;
    dishes: Dish[];
}

/* ── Colors ── */
const C = {
    ruby: "#E24A5D",
    teal: "#70B897",
    gold: "#F2D43D",
    mint: "#AEE0CE",
    offWhite: "#F5F5F5",
    dark: "#1A1C1B",
};

/* ── Full Menu Data ── */
const menuData: Category[] = [
    {
        id: "small-plates",
        label: "Small Plates",
        subtitle: "To Begin With",
        dishes: [
            { name: "Ex Girlfriend", desc: "3 pieces of pocket paneer tikka stuffed with Kolhapuri spicy green chilli thecha", price: 359, diet: "veg", spicy: 3, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=70", tag: "Bestseller" },
            { name: "Cajun Paneer", desc: "4 pieces of malai paneer tikka, bell peppers & cajun pepper masala", price: 359, diet: "veg", spicy: 2, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=70" },
            { name: "Sabka Baap Soya Chap", desc: "Jalandhar soya chaps, red chilli & garlic", price: 299, diet: "veg", spicy: 2, img: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&q=70" },
            { name: "Aloo Mushai", desc: "4 pieces of stuffed Peshawari potatoes, nuts & chilli cheese mix", price: 259, diet: "veg", spicy: 1, img: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=400&q=70" },
            { name: "Morrocon Mushroom Shashlik", desc: "10 pieces of stuffed mushrooms, char roasted over tandoor", price: 359, diet: "veg", spicy: 1, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=70" },
            { name: "Broccoli Seekh Kebab", desc: "4 pieces roasted broccoli, Italian mozzarella, herbs & vegetable seekh", price: 329, diet: "veg", spicy: 1, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=70" },
            { name: "Mumbai Ka Don Kon", desc: "6 pieces of prawns Koliwada, crunchy, crushed mint chutney", price: 399, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=400&q=70", tag: "Chef's Pick" },
            { name: "Pathani Momos", desc: "4 pieces of chicken steamed momos, chickpeas salsa & sour cream", price: 279, diet: "nonveg", spicy: 1, img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=70" },
            { name: "Pushpa Raj 3", desc: "3 baked potatoes with chopper chicken tikka, roasted malai chicken, bombay style kheema", price: 299, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=70" },
            { name: "Malgudi Days", desc: "Tawa roasted strips of chicken, Tamil green chilli masala", price: 299, diet: "nonveg", spicy: 3, img: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400&q=70" },
            { name: "Diljale Momos", desc: "4 pan fried Tibetan momos, roasted chicken stuffing", price: 289, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400&q=70" },
            { name: "American BBQ Wings", desc: "4 crispy fried wings tossed in sweety & spicy BBQ sauce", price: 299, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1608039829572-9b0d867a22b9?w=400&q=70" },
            { name: "Signature Tandoori Momos", desc: "4 oozy chicken & cheese momos, coated in chatpata masala jhol", price: 369, diet: "nonveg", spicy: 3, img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=70", tag: "Signature" },
            { name: "Gunpowder Chicken Poppers", desc: "6 breaded chicken poppers, gunpowder sprinkle, fries", price: 319, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=70" },
            { name: "Smokey Chicken", desc: "Oyster chicken, smokey seasoning & lettuce", price: 359, diet: "nonveg", spicy: 1, img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&q=70" },
        ],
    },
    {
        id: "mains",
        label: "Main Course",
        subtitle: "The Heart of It",
        dishes: [
            { name: "Param Sundari", desc: "Pieces of paneer dunked in rich creamy pepper gravy", price: 399, diet: "veg", spicy: 2, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=70", tag: "Bestseller" },
            { name: "Cheese Butter Masala", desc: "Luscious paneer tikka, Amul cheese, tadka garlic & makhani masala", price: 399, diet: "veg", spicy: 1, img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=70" },
            { name: "Paneer Karhai", desc: "Cooked in an iron karhai, malai paneer cubes with bell peppers, onions & tomato", price: 399, diet: "veg", spicy: 2, img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=70" },
            { name: "Classic Kolhapuri", desc: "Mixed vegetables in Kolhapuri masala", price: 299, diet: "veg", spicy: 3, img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=70" },
            { name: "Mushroom Chettinad", desc: "Braised mushrooms, roasted coconut chettinad masala", price: 399, diet: "veg", spicy: 2, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=70" },
            { name: "Dal Makhani", desc: "12 hours of simmering, laced with rare ancient herbs & spices", price: 399, diet: "veg", spicy: 1, img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=70", tag: "Must Try" },
            { name: "Awadhi Paneer", desc: "Lagaan roasted paneer with bell peppers & Awadhi spice mix", price: 399, diet: "veg", spicy: 1, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=70" },
            { name: "Kakke Di Dal", desc: "Long simmer yellow dal with kakke da tadka", price: 259, diet: "veg", spicy: 1, img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=70" },
            { name: "Hum Paanch", desc: "Five types of lentils, slow cooked with ghee & whole spices", price: 269, diet: "veg", spicy: 1, img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=70" },
            { name: "Butter Chicken Fry", desc: "Luscious chicken tikka, makhani masala, burnt garlic chilli fry", price: 399, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=70", tag: "Bestseller" },
            { name: "Jija Saali", desc: "Chicken dunked into creamy lemon pepper masala", price: 399, diet: "nonveg", spicy: 1, img: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400&q=70" },
            { name: "Lagaan Ke Parindey", desc: "Traditional Awadhi recipe, roasted chicken breast & bell peppers", price: 399, diet: "nonveg", spicy: 1, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=70" },
            { name: "Kombadi Wade", desc: "Malvani chicken curry, multi grain poori", price: 399, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=70" },
            { name: "Malabar Chicken Curry", desc: "Bone in chicken, Malabar spice mix & squeezed coconut milk", price: 399, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=70" },
            { name: "Prawns Curry", desc: "Coconut milk, byadagi chillies & sea prawns curry", price: 399, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=400&q=70" },
            { name: "Punjabi Chicken Bharta", desc: "Hand pulled tandoori chicken with chopped onion & tomato", price: 399, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=70" },
            { name: "Railway Mutton Curry", desc: "Mutton curry, whole spices, Anglo-Indian style", price: 459, diet: "nonveg", spicy: 2, img: "https://images.unsplash.com/photo-1545247181-516773cae754?w=400&q=70", tag: "Premium" },
        ],
    },
    {
        id: "desserts",
        label: "Desserts",
        subtitle: "Kuch Meetha Ho Jaye?",
        dishes: [
            { name: "Pahadi Gajar Ka Halwa", desc: "Seasonal — slow-cooked carrot halwa with desi ghee", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1666190020011-2681bbfb554c?w=400&q=70" },
            { name: "Sizzling Brownie", desc: "Hot sizzling chocolate brownie with ice cream", price: 299, diet: "veg", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=70", tag: "Popular" },
            { name: "Shahi Tukda", desc: "Royal bread pudding soaked in sweet rabdi", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=70" },
            { name: "Bachpan Ki Yaadein", desc: "Barf K Gole — ask for available flavors!", price: 149, diet: "veg", img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&q=70" },
            { name: "Moong Dal Ka Halwa", desc: "Traditional slow-cooked moong dal halwa", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1666190020011-2681bbfb554c?w=400&q=70" },
            { name: "Bulbul", desc: "Rich & creamy fusion of rabdi and kulfi", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=70" },
            { name: "Creme Caramel", desc: "Creamy vanilla pudding with butter caramel toffee", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=70" },
            { name: "Lotus Biscoff Gelato", desc: "Creamy Lotus Biscoff flavored gelato", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1557142046-c704a3adf364?w=400&q=70" },
            { name: "Ferrero Rocher Gelato", desc: "Rich hazelnut chocolate gelato", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1557142046-c704a3adf364?w=400&q=70" },
            { name: "Chocolate Mousse Cake", desc: "Decadent layered chocolate mousse", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=70" },
        ],
    },
    {
        id: "drinks",
        label: "Drinks",
        subtitle: "Sip & Chill",
        dishes: [
            { name: "Espresso Martini", desc: "Vodka, fresh espresso, Kahlúa & coffee beans", price: 599, diet: "veg", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=70", tag: "Signature" },
            { name: "Old Fashioned", desc: "Bourbon, bitters, orange peel & sugar cube", price: 549, diet: "veg", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=70" },
            { name: "Mango Lassi", desc: "Thick Alphonso mango yogurt shake", price: 199, diet: "veg", img: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&q=70" },
            { name: "Masala Chai", desc: "Kadak chai with house-blend masala", price: 99, diet: "veg", img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=70" },
            { name: "Mojito Garden", desc: "Fresh mint, lime, sparkling water — classic refresher", price: 249, diet: "veg", img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&q=70" },
            { name: "Rose Sharbat", desc: "Chilled rose water with rooh afza & basil seeds", price: 149, diet: "veg", img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&q=70" },
        ],
    },
];

/* ── Helpers ── */
function DietBadge({ diet }: { diet: DietType }) {
    return (
        <span className={`inline-flex items-center justify-center w-4 h-4 rounded-sm border-2 shrink-0 ${diet === "veg" ? "border-green-600" : "border-red-600"}`}>
            <span className={`w-2 h-2 rounded-full ${diet === "veg" ? "bg-green-600" : "bg-red-600"}`} />
        </span>
    );
}

function SpiceLevel({ level }: { level: number }) {
    return (
        <span className="flex gap-0.5 ml-1">
            {Array.from({ length: level }).map((_, i) => (
                <span key={i} className="text-[10px]">🌶</span>
            ))}
        </span>
    );
}

/* ── MENU OVERLAY ── */
export default function MenuOverlay({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
}) {
    const [activeCategory, setActiveCategory] = useState(menuData[0].id);
    const [dietFilter, setDietFilter] = useState<"all" | "veg" | "nonveg">("all");

    // Stop Lenis smooth scroll when overlay is open
    useEffect(() => {
        if (isOpen) {
            stopLenis();
            document.body.style.overflow = "hidden";
        } else {
            startLenis();
            document.body.style.overflow = "";
        }
        return () => {
            startLenis();
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const currentCategory = menuData.find((c) => c.id === activeCategory) || menuData[0];
    const filteredDishes = currentCategory.dishes.filter((d) =>
        dietFilter === "all" ? true : d.diet === dietFilter
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-200"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ background: C.offWhite }}
                >
                    {/* Scrollable wrapper — plain div, no framer motion interference */}
                    <div
                        className="absolute inset-0 overflow-y-auto"
                        data-lenis-prevent
                        style={{ WebkitOverflowScrolling: "touch", overscrollBehavior: "contain" }}
                    >
                        {/* ── Sticky Header ── */}
                        <div
                            className="sticky top-0 z-20"
                            style={{ background: `${C.offWhite}ee`, backdropFilter: "blur(12px)" }}
                        >
                            <div className="flex items-center justify-between px-5 md:px-12 py-4 border-b" style={{ borderColor: `${C.dark}0a` }}>
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-display font-bold" style={{ color: C.dark }}>Our Menu</h2>
                                    <p className="text-[11px] font-accent mt-0.5" style={{ color: `${C.dark}50` }}>{currentCategory.subtitle}</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
                                    style={{ background: `${C.dark}08` }}
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.dark} strokeWidth="2.5" strokeLinecap="round">
                                        <path d="M18 6L6 18M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Controls */}
                            <div className="px-5 md:px-12 py-3 border-b" style={{ borderColor: `${C.dark}06` }}>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                    {/* Category Tabs */}
                                    <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                                        {menuData.map((cat) => (
                                            <button
                                                key={cat.id}
                                                onClick={() => setActiveCategory(cat.id)}
                                                className="whitespace-nowrap px-5 py-2 rounded-full text-[11px] font-accent font-bold uppercase tracking-widest transition-all duration-300"
                                                style={{
                                                    background: activeCategory === cat.id ? C.dark : "transparent",
                                                    color: activeCategory === cat.id ? C.offWhite : `${C.dark}40`,
                                                }}
                                            >
                                                {cat.label}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Diet Filter */}
                                    <div className="flex items-center gap-1.5 shrink-0">
                                        <button
                                            onClick={() => setDietFilter("all")}
                                            className="px-3.5 py-1.5 rounded-full text-[10px] font-accent font-bold uppercase tracking-widest transition-all"
                                            style={{
                                                background: dietFilter === "all" ? `${C.dark}10` : "transparent",
                                                color: dietFilter === "all" ? C.dark : `${C.dark}30`,
                                            }}
                                        >
                                            All
                                        </button>
                                        <button
                                            onClick={() => setDietFilter("veg")}
                                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-accent font-bold uppercase tracking-widest transition-all"
                                            style={{
                                                background: dietFilter === "veg" ? "#16a34a12" : "transparent",
                                                color: dietFilter === "veg" ? "#15803d" : `${C.dark}30`,
                                            }}
                                        >
                                            <span className="w-2.5 h-2.5 rounded-sm border-2 border-green-600 flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-green-600" /></span>
                                            Veg
                                        </button>
                                        <button
                                            onClick={() => setDietFilter("nonveg")}
                                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-accent font-bold uppercase tracking-widest transition-all"
                                            style={{
                                                background: dietFilter === "nonveg" ? "#dc262612" : "transparent",
                                                color: dietFilter === "nonveg" ? "#b91c1c" : `${C.dark}30`,
                                            }}
                                        >
                                            <span className="w-2.5 h-2.5 rounded-sm border-2 border-red-600 flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /></span>
                                            Non-Veg
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── Dish List ── */}
                        <div className="px-5 md:px-12 py-6 pb-24">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeCategory + dietFilter}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {filteredDishes.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0">
                                            {filteredDishes.map((dish, i) => (
                                                <motion.div
                                                    key={dish.name}
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: Math.min(i * 0.025, 0.2), duration: 0.35 }}
                                                    className="group"
                                                >
                                                    <div className="flex gap-4 py-4 border-b px-2 -mx-2 rounded-lg transition-colors" style={{ borderColor: `${C.dark}06` }}>
                                                        {/* Thumbnail */}
                                                        {dish.img && (
                                                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden shrink-0" style={{ boxShadow: `0 0 0 1px ${C.dark}08` }}>
                                                                <img src={dish.img} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                                                            </div>
                                                        )}
                                                        {/* Info */}
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-center gap-2 mb-0.5">
                                                                <DietBadge diet={dish.diet} />
                                                                <h4 className="font-display font-bold text-sm md:text-base truncate" style={{ color: C.dark }}>{dish.name}</h4>
                                                                {dish.spicy && <SpiceLevel level={dish.spicy} />}
                                                            </div>
                                                            <p className="font-body text-[11px] md:text-xs leading-relaxed line-clamp-2" style={{ color: `${C.dark}40` }}>{dish.desc}</p>
                                                            {dish.tag && (
                                                                <span
                                                                    className="inline-block mt-1.5 text-[8px] font-accent font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                                                                    style={{ color: C.teal, background: `${C.teal}15` }}
                                                                >
                                                                    {dish.tag}
                                                                </span>
                                                            )}
                                                        </div>
                                                        {/* Price */}
                                                        <div className="shrink-0 text-right self-center">
                                                            <span className="font-display font-bold text-base md:text-lg" style={{ color: C.dark }}>₹{dish.price}</span>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="py-20 text-center">
                                            <p className="font-body text-base" style={{ color: `${C.dark}25` }}>
                                                No {dietFilter === "veg" ? "vegetarian" : "non-vegetarian"} items in this category.
                                            </p>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            <div className="mt-8 text-center">
                                <span className="text-[10px] font-accent font-bold uppercase tracking-widest" style={{ color: `${C.dark}15` }}>
                                    {filteredDishes.length} {filteredDishes.length === 1 ? "dish" : "dishes"} · {currentCategory.label}
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
