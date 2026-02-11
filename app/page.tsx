"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import BugattiScrollCanvas from "@/components/BugattiScrollCanvas";
import BugattiExperience from "@/components/BugattiExperience";
import Navbar from "@/components/Navbar";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main ref={containerRef} className="relative h-[500vh] bg-pagani-black">
      <Navbar />

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <BugattiScrollCanvas scrollYProgress={scrollYProgress} />
        <BugattiExperience scrollYProgress={scrollYProgress} />
      </div>

      {/* Scroll indicator - fade out on scroll */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce text-xs tracking-widest pointer-events-none mix-blend-difference z-20">
        SCROLL TO EXPLORE
      </div>
    </main>
  );
}
