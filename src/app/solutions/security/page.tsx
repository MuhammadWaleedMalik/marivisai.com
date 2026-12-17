"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  FaArrowRight, FaPlay, FaPause, FaShieldAlt, FaShip,
  FaTools, FaLock, FaGlobe, FaBox, FaStar, FaQuoteLeft,
  FaChartLine, FaEye, FaBell, FaClock, FaExclamationTriangle,
  FaUserSecret, FaVideo, FaChartBar
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";
const BG_WHITE = "#FFFFFF";
const BG_GRAY = "#F8FAFC";

// ============================================================================
// CENTRALIZED VIDEO/IMAGE ARRAY
// ============================================================================
const mediaArray = {
  heroVideo: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b8d933475948cfecbd3_shipin-incident-stack-serious-crew_mp4.mp4",
  section1Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b9280fc78a6d60d116e_shipin-incident-stack-security-breaches_mp4.mp4",
  section2Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b82ae3b111bcab3351b_shipin-incident-stack-bridge-discipline_mp4.mp4",
  section3Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98c05936a894fc6f45ba1_shipin-incident-module-1_mp4.mp4",
  chartImage: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97/69c27ecd6af38c68749da3cf_Cta%20banner.avif",
  dashboardImage: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97/69b98d72706154a91c030e0c_Platform-Incident-2.avif",
};

// ============================================================================
// PAGE 1: HERO WITH VIDEO (Text Left, Video Right)
// ============================================================================
const heroData = {
  badge: "Solutions",
  heading: "Protect Vessels, Crews, and Operations",
  description: "Detect unauthorized access, monitor critical onboard areas, and maintain continuous awareness across voyages and port operations.",
  videoUrl: mediaArray.heroVideo,
  ctaText: "Book a demo",
  ctaLink: "/demo",
  secondaryCta: "See the Platform",
  secondaryLink: "/platform",
};

// ============================================================================
// PAGE 2: Security Gaps Are Invisible Until It’s Too Late (2 videos per row)
// ============================================================================
const page2Data = {
  heading: "Security Gaps Are Invisible Until It's Too Late",
  description: "Unauthorized access, unsecured gangways, and blind spots don't trigger alerts until after exposure occurs. By then, the risk has already materialized.",
  cards: [
    { icon: FaEye, title: "Unattended access points create exposure", color: ACCENT_COLOR },
    { icon: FaExclamationTriangle, title: "Thermal anomalies signal potential fire risk", color: ACCENT_COLOR },
    { icon: FaUserSecret, title: "Unsafe deck practices normalize", color: ACCENT_COLOR },
    { icon: FaLock, title: "Unauthorized movement in restricted areas", color: ACCENT_COLOR },
  ],
};

// ============================================================================
// SECTIONS 3-7: Alternating Video/Text layouts
// ============================================================================
const sectionsData = [
  {
    title: "Continuous Behavioral Visibility, Not Periodic Oversight",
    description: "FleetVision provides real-time awareness of onboard activity, turning security from reactive reporting into continuous monitoring.",
    items: [],
    videoUrl: mediaArray.section1Video,
    imageOnRight: true,
  },
  {
    title: "Detect Behavioral Drift Before It Becomes Incident Risk",
    description: "Behavior rarely fails suddenly. It degrades gradually. FleetVision surfaces that degradation early.",
    items: [
      "Surface watchkeeping inconsistencies before exposure increases",
      "Identify recurring PPE gaps and unsafe positioning",
      "Detect variations in maintenance execution quality",
      "Highlight procedural deviations during routine operations",
    ],
    videoUrl: mediaArray.section2Video,
    imageOnRight: false,
  },
  {
    title: "Benchmark Execution Across Vessels",
    description: "FleetVision evaluates execution consistently across vessels, revealing where culture and discipline are strongest and where they are weakening.",
    items: [
      "Compare behavioral patterns across ships",
      "Identify outliers before incidents occur",
      "Detect systemic drift across fleets",
      "Quantify variance in safety execution",
    ],
    videoUrl: mediaArray.section2Video,
    imageOnRight: true,
    hasChart: true,
  },
  {
    title: "Limit Severity Through Faster, Aligned Response",
    description: "Without objective operational evidence, safety culture is anecdotal. FleetVision makes it measurable.",
    items: [
      "Convert onboard behavior into structured data",
      "Track trends over time, not just event outcomes",
      "Link operational execution to real-world exposure",
      "Establish a FleetVision Performance Score",
    ],
    videoUrl: mediaArray.section3Video,
    imageOnRight: false,
  },
  {
    title: "Reinforce Standards Without Increasing Administrative Burden",
    description: "Prevention does not require more paperwork. It requires better visibility.",
    items: [
      "Provide objective evidence for ship-to-shore conversations",
      "Support training with real operational context",
      "Strengthen accountability without micromanagement",
      "Reduce reliance on reactive investigations",
    ],
    videoUrl: mediaArray.section1Video,
    imageOnRight: true,
  },
];

// ============================================================================
// STATS SECTION
// ============================================================================
const statsData = {
  heading: "What This Looks Like in Live Fleet Operations",
  description: "Deployed across hundreds of vessels and processing billions of hours of onboard video annually, FleetVision turns human execution into measurable risk control.",
  stats: [
    { value: "63%", label: "reduction in crew injuries", icon: FaShieldAlt },
    { value: "23%", label: "reduction in main engine fires", icon: FaTools },
    { value: "17%", label: "increase in bridge compliance", icon: FaShip },
    { value: "40%", label: "reduction in losses", icon: FaChartLine },
  ],
  chartImage: mediaArray.chartImage,
  dashboardImage: mediaArray.dashboardImage,
};

// ============================================================================
// DEMO CTA SECTION
// ============================================================================
const demoData = {
  heading: "Prevent High-Impact Incidents",
  description: "Without measurable operational evidence, safety culture is anecdotal. FleetVision makes it measurable.",
  ctaText: "Book a demo",
  ctaLink: "/demo",
  backgroundImage: mediaArray.chartImage,
};

// ============================================================================
// ANIMATION COMPONENTS
// ============================================================================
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

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function SecurityPage() {
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [videoStates, setVideoStates] = useState<Record<number, boolean>>({});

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

  const toggleSectionVideo = (index: number, videoRef: React.RefObject<HTMLVideoElement | null>) => {
    if (videoRef.current) {
      const isPlaying = videoStates[index];
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setVideoStates(prev => ({ ...prev, [index]: !isPlaying }));
    }
  };

  return (
    <div className="min-h-screen">

      {/* ===== PAGE 1: HERO WITH VIDEO (Text Left, Video Right) ===== */}
      <section className="py-20 min-h-screen flex items-center" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide mb-4 inline-block" style={{ color: ACCENT_COLOR }}>{heroData.badge}</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">{heroData.heading}</h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">{heroData.description}</p>
              <div className="flex flex-wrap gap-4">
                <Link href={heroData.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: ACCENT_COLOR }}>
                  {heroData.ctaText} <FaArrowRight />
                </Link>
                <Link href={heroData.secondaryLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold border-2 border-white text-white transition hover:bg-white/10">
                  {heroData.secondaryCta}
                </Link>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <video ref={heroVideoRef} autoPlay loop muted playsInline className="w-full h-auto">
                <source src={heroData.videoUrl} type="video/mp4" />
              </video>
              <button onClick={toggleHeroVideo} className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition">
                {isHeroVideoPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 2: Security Gaps Are Invisible (4 cards grid) ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{page2Data.heading}</h2>
            <p className="text-lg text-gray-600">{page2Data.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {page2Data.cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div key={idx} whileHover={{ y: -5 }} className="bg-gray-50 rounded-xl p-6 text-center shadow-md hover:shadow-lg transition">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: ACCENT_COLOR + "20" }}>
                    <Icon size={28} style={{ color: ACCENT_COLOR }} />
                  </div>
                  <h3 className="font-semibold text-gray-800">{card.title}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== SECTIONS 3-7: Alternating Video/Text layouts ===== */}
      {sectionsData.map((section, idx) => {
        const videoRef = useRef<HTMLVideoElement>(null);
        const isPlaying = videoStates[idx + 10];
        return (
          <FadeInUp key={idx} className="py-20" style={{ backgroundColor: idx % 2 === 0 ? BG_LIGHT : BG_WHITE }}>
            <div className="container mx-auto px-6">
              <div className={`flex flex-col ${section.imageOnRight ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}>
                <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: idx % 2 === 0 ? "white" : PRIMARY_COLOR }}>{section.title}</h2>
                  <p className={`text-lg mb-6 ${idx % 2 === 0 ? "text-gray-300" : "text-gray-600"}`}>{section.description}</p>
                  {section.items.length > 0 && (
                    <ul className="space-y-3">
                      {section.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-3">
                          <FaCheckCircle className={`mt-1 flex-shrink-0 ${idx % 2 === 0 ? "text-green-400" : "text-green-500"}`} />
                          <span className={idx % 2 === 0 ? "text-gray-200" : "text-gray-700"}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.hasChart && (
                    <div className="mt-6 rounded-xl overflow-hidden">
                      <img src={statsData.dashboardImage} alt="FleetVision Performance Dashboard" className="w-full h-auto" />
                    </div>
                  )}
                </div>
                <div className="flex-1 relative rounded-2xl overflow-hidden shadow-2xl">
                  <video ref={videoRef} autoPlay loop muted playsInline className="w-full h-auto">
                    <source src={section.videoUrl} type="video/mp4" />
                  </video>
                  <button onClick={() => toggleSectionVideo(idx + 10, videoRef)} className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition">
                    {isPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
                  </button>
                </div>
              </div>
            </div>
          </FadeInUp>
        );
      })}

      {/* ===== STATS SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">{statsData.heading}</h2>
            <p className="text-lg text-gray-300">{statsData.description}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {statsData.stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div key={idx} whileHover={{ scale: 1.05 }} className="text-center text-white">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center bg-white/20">
                    <Icon size={32} />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src={statsData.chartImage} alt="FleetVision Score by Vessel Chart" className="w-full h-auto" />
          </div>
          <div className="text-center mt-8 text-white text-sm">
            <p>Large cargo ship in water with snow-capped mountains in the background and a FleetVision™ Score of 89 displayed on top.</p>
          </div>
        </div>
      </FadeInUp>

      {/* ===== DEMO CTA SECTION ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">{demoData.heading}</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">{demoData.description}</p>
          <Link href={demoData.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition hover:scale-105" style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}>
            {demoData.ctaText} <FaArrowRight />
          </Link>
        </div>
      </FadeInUp>

    </div>
  );
}

// Helper component for checkmark
function FaCheckCircle({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" width="18" height="18">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );
}