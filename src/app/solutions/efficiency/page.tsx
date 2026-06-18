"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaArrowRight, FaPlay, FaPause, FaShieldAlt, FaShip, 
  FaTools, FaChartLine, FaCheckCircle, FaClock, FaBolt
} from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";
const BG_WHITE = "#FFFFFF";

const mediaArray = {
  heroVideo: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98c05936a894fc6f45ba1_shipin-incident-module-1_mp4.mp4",
  section1Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69ce79749592805113be7385_shipin-hero-motion3_mp4.mp4",
  chartImage: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97/69c27ecd6af38c68749da3cf_Cta%20banner.avif",
};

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

export default function EfficiencyPage() {
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  const toggleHeroVideo = () => {
    if (heroVideoRef.current) {
      if (isHeroVideoPlaying) {
        heroVideoRef.current.pause();
      } else {
        heroVideoRef.current.play();
      }
      setIsHeroVideoPlaying(!isHeroVideoPlaying);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 min-h-screen flex items-center" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide mb-4 inline-block" style={{ color: ACCENT_COLOR }}>Solutions</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">Optimize Operations with AI Intelligence</h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">Turn vessel activity into measurable performance gains. Ensure procedures are followed and identify inefficiencies across your entire fleet.</p>
              <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: ACCENT_COLOR }}>
                Book a demo <FaArrowRight />
              </Link>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <video ref={heroVideoRef} autoPlay loop muted playsInline className="w-full h-auto">
                <source src={mediaArray.heroVideo} type="video/mp4" />
              </video>
              <button onClick={toggleHeroVideo} className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition">
                {isHeroVideoPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: FaBolt, title: "Process Optimization", desc: "Identify bottlenecks in daily routines and streamline workflows for better fuel and time efficiency." },
              { icon: FaChartLine, title: "Performance Metrics", desc: "Compare vessel performance using objective data and implement best practices fleet-wide." },
              { icon: FaClock, title: "Reduced Downtime", desc: "Spot early signs of equipment misuse or wear to prevent unplanned maintenance and delays." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all">
                <feature.icon className="text-4xl mb-6" style={{ color: ACCENT_COLOR }} />
                <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* Stats Section */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-white">Efficiency in Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {[
              { val: "15%", label: "Fuel Savings" },
              { val: "30%", label: "Time Optimized" },
              { val: "25%", label: "Fewer Delays" },
              { val: "20%", label: "ROI Increase" }
            ].map((stat, i) => (
              <div key={i} className="text-white">
                <div className="text-4xl md:text-6xl font-bold mb-2">{stat.val}</div>
                <div className="text-sm text-gray-300 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
          <img src={mediaArray.chartImage} alt="Efficiency Chart" className="rounded-2xl shadow-2xl w-full max-w-5xl mx-auto" />
        </div>
      </FadeInUp>
    </div>
  );
}
