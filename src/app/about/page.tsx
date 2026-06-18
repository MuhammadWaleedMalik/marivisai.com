"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { FaShip, FaGlobe, FaUsers, FaChartLine } from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";
const BG_WHITE = "#FFFFFF";

function FadeInUp({ children, delay = 0, className = "", style = {} }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className} style={style}>
      {children}
    </motion.div>
  );
}


export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 border-b border-white/5" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Intelligence for the <span style={{ color: ACCENT_COLOR }}>Global Fleet.</span></h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-10">marivisai is at the forefront of maritime AI technology. We help the world's leading ship owners and operators turn onboard data into real-time operational signals that save lives and protect assets.</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>Our Mission</h2>
              <p className="text-xl text-gray-600 leading-relaxed">To eliminate operational risk in the maritime industry through the power of real-time AI visibility and objective operational evidence.</p>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>Our Vision</h2>
              <p className="text-xl text-gray-600 leading-relaxed">A future where every vessel operates with total situational awareness, ensuring the safety of every crew member and the integrity of every voyage.</p>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* Values */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-16">The marivisai Edge</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: FaShip, title: "Maritime First", desc: "Built specifically for the unique challenges of deep-sea operations." },
              { icon: FaGlobe, title: "Global Impact", desc: "Reducing emissions and protecting oceans on a global scale." },
              { icon: FaUsers, title: "Crew Centric", desc: "Designed to support and protect the people who keep the world moving." },
              { icon: FaChartLine, title: "Data Driven", desc: "Turning complex video data into simple, actionable intelligence." }
            ].map((value, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center">
                <value.icon className="text-4xl mx-auto mb-6" style={{ color: ACCENT_COLOR }} />
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInUp>
    </div>
  );
}
