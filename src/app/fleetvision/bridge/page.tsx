"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaArrowRight, FaPlay, FaPause, FaShip, FaAnchor, FaCheckCircle
} from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";
const BG_WHITE = "#FFFFFF";

const mediaArray = {
  heroVideo: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b82ae3b111bcab3351b_shipin-incident-stack-bridge-discipline_mp4.mp4",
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

export default function BridgeModulePage() {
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
      <section className="py-20 min-h-screen flex items-center" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide mb-4 inline-block" style={{ color: ACCENT_COLOR }}>Product Module</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">Bridge Watchkeeping & Navigation</h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">Correct navigation drift before incidents. Identify unsafe watchkeeping and risky navigation behaviors early to reduce collision risk.</p>
              <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: ACCENT_COLOR }}>
                Schedule a Demo <FaArrowRight />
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

      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: PRIMARY_COLOR }}>Module Capabilities</h2>
          <div className="space-y-6">
            {[
              "Real-time watchkeeping presence detection",
              "Automated navigation procedure audits",
              "Early warning for close-quarter situations",
              "Bridge team behavior analysis during critical maneuvers",
              "Video-backed evidence for navigational incidents"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border-l-4" style={{ borderColor: ACCENT_COLOR }}>
                <FaCheckCircle className="text-green-500 text-xl flex-shrink-0" />
                <p className="text-gray-700 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInUp>
    </div>
  );
}
