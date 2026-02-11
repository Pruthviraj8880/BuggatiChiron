"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 transition-all duration-300",
                scrolled ? "bg-pagani-black/50 backdrop-blur-md border-b border-white/10" : "bg-transparent border-b border-transparent"
            )}
        >
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-pagani-gold flex items-center justify-center text-black font-bold font-orbitron text-xs">
                    EB
                </div>
                <span className="font-orbitron font-bold tracking-widest text-xl">BUGATTI</span>
            </div>

            <button className="hidden md:block px-6 py-2 border border-white/20 hover:border-pagani-gold hover:text-pagani-gold transition-colors duration-300 rounded-sm text-sm tracking-widest font-rajdhani uppercase">
                Inquire
            </button>
        </motion.nav>
    );
}
