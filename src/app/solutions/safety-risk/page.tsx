"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaArrowRight, FaPlay, FaPause, FaShieldAlt, FaShip, 
  FaTools, FaLock, FaGlobe, FaBox, FaStar, FaQuoteLeft,
  FaChartLine, FaEye, FaBell, FaClock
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
  heroVideo: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b73379d282f9be9cc93_shipin-incident-hero_mp4.mp4",
  section1Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b82ae3b111bcab3351b_shipin-incident-stack-bridge-discipline_mp4.mp4",
  section2Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b8816961b79c81df5ac_shipin-incident-stack-main-engine_mp4.mp4",
  section3Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b8d933475948cfecbd3_shipin-incident-stack-serious-crew_mp4.mp4",
  section4Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98b9280fc78a6d60d116e_shipin-incident-stack-security-breaches_mp4.mp4",
  section5Video: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69b98c05936a894fc6f45ba1_shipin-incident-module-1_mp4.mp4",
  chartImage: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97/69c27ecd6af38c68749da3cf_Cta%20banner.avif",
};

// ============================================================================
// PAGE 1: HERO WITH VIDEO (Text Left, Video Right)
// ============================================================================
const heroData = {
  badge: "Solutions",
  heading: "Detect Risk Early. Act Before It Escalates.",
  description: "Turn onboard video into real-time operational signals that prevent incidents, injuries, and claims.",
  videoUrl: mediaArray.heroVideo,
  ctaText: "Book a demo",
  ctaLink: "/demo",
};

// ============================================================================
// PAGE 2: Maritime Risk Doesn't Start with Incidents (2 videos per row)
// ============================================================================
const page2Data = {
  heading: "Maritime Risk Doesn't Start with Incidents",
  description: "Catastrophic events rarely start catastrophically. They develop during routine operations when execution drifts and early warning signs go unseen. By the time an incident report is written or an alarm escalates, exposure has already grown.",
  videos: [
    { url: "/videos/risk-1.mp4", title: "Risk Detection" },
    { url: "/videos/risk-2.mp4", title: "Early Warning" },
  ],
};

// ============================================================================
// SECTIONS 3-7: Alternating Video/Text layouts
// ============================================================================
const sectionsData = [
  {
    title: "Continuous Prevention, Not Post-Event Investigation",
    description: "FleetVision operates during normal operations, converting everyday execution into early, actionable risk signals. This shifts prevention from policy to live operational control.",
    items: [
      "Operational standards do not collapse overnight. They drift. FleetVision surfaces that drift while correction is still controlled.",
      "Detect execution gaps across core risk areas",
      "Identify vessels where standards are slipping",
      "Surface early signals that precede major incidents",
      "Intervene before risk escalates",
    ],
    videoUrl: mediaArray.section1Video,
    imageOnRight: true,
  },
  {
    title: "Catching Early Warning Signs",
    description: "Major incidents leave measurable indicators before impact. FleetVision consolidates those indicators into a clear operational view.",
    items: [
      "Spot watchkeeping breakdown before navigational risk increases",
      "Detect heat, smoke, or abnormal equipment behavior before fire escalates",
      "Surface unsafe deck conditions before injury occurs",
      "Highlight irregular compliance or access issues before findings or breaches",
    ],
    videoUrl: mediaArray.section2Video,
    imageOnRight: false,
  },
  {
    title: "Limit Severity Through Faster, Aligned Response",
    description: "When risk elevates, delayed clarity increases exposure. FleetVision ensures ship and shore operate from the same operational evidence during critical moments.",
    items: [
      "Share real-time operational context across teams",
      "Reduce delay between detection and follow-up",
      "Act with evidence rather than assumptions",
      "Stabilize conditions before disruption spreads",
    ],
    videoUrl: mediaArray.section3Video,
    imageOnRight: true,
  },
  {
    title: "Shift from Investigation to Continuous Risk Control",
    description: "Instead of managing risk after reports are written, FleetVision enables continuous oversight during everyday operations, strengthening control across the fleet.",
    items: [
      "Maintain persistent visibility during normal operations",
      "Prioritize attention where exposure is emerging now",
      "Reinforce standards consistently across vessels",
      "Reduce reliance on hindsight after incidents or audits",
    ],
    videoUrl: mediaArray.section4Video,
    imageOnRight: false,
  },
];

// ============================================================================
// STATS SECTION
// ============================================================================
const statsData = {
  heading: "What This Looks Like in Live Fleet Operations",
  description: "Deployed across hundreds of vessels and processing billions of hours of onboard video annually, FleetVision operates continuously during normal operations, turning execution into measurable risk reduction.",
  stats: [
    { value: "63%", label: "reduction in crew injuries", icon: FaShieldAlt },
    { value: "23%", label: "reduction in main engine fires", icon: FaTools },
    { value: "17%", label: "increase in bridge compliance", icon: FaShip },
    { value: "40%", label: "reduction in losses", icon: FaChartLine },
  ],
  chartImage: mediaArray.chartImage,
};

// ============================================================================
// DEMO CTA SECTION
// ============================================================================
const demoData = {
  heading: "See FleetVision in Action",
  description: "Book a demo to see how FleetVision can help you detect risk early and prevent incidents before they escalate.",
  ctaText: "Book a demo",
  ctaLink: "/demo",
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
export default function SafetyRiskPage() {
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
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ color: "white" }}>{heroData.heading}</h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">{heroData.description}</p>
              <Link href={heroData.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: ACCENT_COLOR }}>
                {heroData.ctaText} <FaArrowRight />
              </Link>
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

      {/* ===== PAGE 2: Maritime Risk Doesn't Start with Incidents (2 videos per row) ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{page2Data.heading}</h2>
            <p className="text-lg text-gray-600">{page2Data.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {page2Data.videos.map((video, idx) => {
              const videoRef = useRef<HTMLVideoElement>(null);
              const isPlaying = videoStates[idx];
              return (
                <div key={idx} className="relative rounded-xl overflow-hidden shadow-lg">
                  <video ref={videoRef} autoPlay loop muted playsInline className="w-full h-auto">
                    <source src={video.url} type="video/mp4" />
                  </video>
                  <button onClick={() => toggleSectionVideo(idx, videoRef)} className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition">
                    {isPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
                  </button>
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full">
                    <span className="text-white text-sm">{video.title}</span>
                  </div>
                </div>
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
          <FadeInUp key={idx} className="py-20 bg-white" >
            <div className="container mx-auto px-6">
              <div className={`flex flex-col ${section.imageOnRight ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}>
                <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{section.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">{section.description}</p>
                  <ul className="space-y-3">
                    {section.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3">
                        <FaCheckCircle className="mt-1 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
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