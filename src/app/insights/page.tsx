"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { FaArrowRight, FaBook, FaFileAlt, FaRegNewspaper } from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";

function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className}>
      {children}
    </motion.div>
  );
}

export default function InsightsPage() {
  const categories = [
    { title: "Blog", desc: "Perspectives on maritime risk and performance.", icon: FaBook, link: "/blog" },
    { title: "White Papers", desc: "Deep research into safety and intelligence.", icon: FaFileAlt, link: "/white-papers" },
    { title: "News & Events", desc: "The latest updates from the marivisai team.", icon: FaRegNewspaper, link: "/news" }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_LIGHT }}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Knowledge & <span style={{ color: ACCENT_COLOR }}>Resources.</span></h1>
          <p className="text-xl text-gray-300 leading-relaxed">Stay informed with the latest research, insights, and perspectives from the leading edge of maritime AI and safety innovation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <FadeInUp key={i} delay={i * 0.1}>
              <Link href={cat.link} className="group block p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:border-[#00B4D8]/30 transition-all duration-300">
                <cat.icon className="text-5xl mb-8 group-hover:scale-110 transition-transform" style={{ color: ACCENT_COLOR }} />
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-[#00B4D8] transition-colors">{cat.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">{cat.desc}</p>
                <div className="flex items-center gap-2 text-sm font-bold text-[#00B4D8] uppercase tracking-widest">
                  Explore <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            </FadeInUp>
          ))}
        </div>
      </div>
    </div>
  );
}
