"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaArrowRight, FaPlay, FaPause, FaShieldAlt, FaShip, 
  FaTools, FaLock, FaGlobe, FaBox, FaStar, FaChartLine,
  FaEye, FaBell, FaClock, FaExclamationTriangle, FaVideo,
  FaCheckCircle, FaChevronRight, FaChartBar, FaEyeSlash
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS (Based on ShipIn.ai branding)
// ============================================================================
const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";
const BG_WHITE = "#FFFFFF";
const BG_GRAY = "#F8FAFC";
const TEXT_DARK = "#1E293B";
const TEXT_LIGHT = "#64748B";

// ============================================================================
// CENTRALIZED MEDIA ARRAY
// ============================================================================
const mediaArray = {
  // Videos
  heroVideo: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97/69a5d6acc6f2d68e27b3932e_fleetvision-header-illustration.avif",
  safetyVideo: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97/69a5d6acc6f2d68e27b3932e_fleetvision-header-illustration.avif",
  bridgeVideo: "/videos/bridge-module.mp4",
  cargoVideo: "/videos/cargo-module.mp4",
  technicalVideo: "/videos/technical-module.mp4",
  marpolVideo: "/videos/marpol-module.mp4",
  securityVideo: "/videos/security-module.mp4",
  
  // Images
  heroImage: "/images/fleetvision-hero.jpg",
  dashboardImage: "/images/fleetvision-dashboard.jpg",
  partnersImage: "/images/partners-banner.png",
  moduleIcon1: "/icons/safety-icon.svg",
  moduleIcon2: "/icons/bridge-icon.svg",
  moduleIcon3: "/icons/cargo-icon.svg",
  moduleIcon4: "/icons/technical-icon.svg",
  moduleIcon5: "/icons/marpol-icon.svg",
  moduleIcon6: "/icons/security-icon.svg",
  
  // Partner Logos
  partner1: "/partners/capital.png",
  partner2: "/partners/hafnia.png",
  partner3: "/partners/spring.png",
  partner4: "/partners/nykline.png",
  partner5: "/partners/riotinto.png",
  partner6: "/partners/laskaridis.png",
  partner7: "/partners/prime.png",
  
  // Trust Badges
  gdprBadge: "/badges/gdpr.svg",
  isoBadge: "/badges/iso27001.svg",
};

// ============================================================================
// PARTNERS DATA
// ============================================================================
const partnersData = {
  heading: "Supporting safety operations across the world's largest fleets",
  logos: [
    mediaArray.partner1,
    mediaArray.partner2,
    mediaArray.partner3,
    mediaArray.partner4,
    mediaArray.partner5,
    mediaArray.partner6,
    mediaArray.partner7,
  ],
};

// ============================================================================
// MODULES DATA (6 modules - Safety, Bridge, Cargo, Technical, Marpol, Security)
// ============================================================================
const modulesData = {
  heading: "Preventative Risk Control, Unified Across Six Modules",
  description: "FleetVision evaluates everyday shipboard operations through five integrated modules and consolidates them into a single authoritative risk score. This enables earlier issue identification, clearer prioritization, and more consistent performance management across the fleet.",
  modules: [
    {
      title: "Safety",
      description: "Reduce injury risk by strengthening the execution of everyday work",
      detail: "FleetVision reduces injury risk by highlighting unsafe PPE use, mooring activity, deck operations in challenging conditions, and drill performance, enabling earlier intervention and safer onboard routines.",
      icon: FaShieldAlt,
      videoKey: "safetyVideo",
      status: "active",
    },
    {
      title: "Bridge",
      description: "Reduce collision risk through better bridge execution",
      detail: "FleetVision reduces collision risk by surfacing gaps in bridge attendance, watchkeeping, and night operations during daily navigation, enabling early correction.",
      icon: FaShip,
      videoKey: "bridgeVideo",
      status: "active",
    },
    {
      title: "Cargo",
      description: "Reduce cargo risk through continuous visibility",
      detail: "FleetVision reduces cargo risk by detecting heat anomalies, unsafe handling, and abnormal hold conditions early, enabling faster response and preventing fires, damage, and loss.",
      icon: FaBox,
      videoKey: "cargoVideo",
      status: "soon",
      ctaText: "Request Early Access",
    },
    {
      title: "Technical",
      description: "Reduce failure and fire risk through early operational signals",
      detail: "FleetVision reduces failure and fire risk by identifying smoke, heat anomalies, and abnormal engine room activity early, allowing crews to act before minor issues escalate into costly disruption.",
      icon: FaTools,
      videoKey: "technicalVideo",
      status: "active",
    },
    {
      title: "Marpol",
      description: "Reduce environmental risk through consistent operational evidence",
      detail: "FleetVision reduces environmental risk by tracking use of compliance-critical systems such as oily water separators and incinerators, supporting consistent execution, clearer audits, and lower regulatory exposure.",
      icon: FaGlobe,
      videoKey: "marpolVideo",
      status: "active",
    },
    {
      title: "Security",
      description: "Strengthen vessel security before problems escalate",
      detail: "FleetVision strengthens vessel security by flagging unattended gangways, unauthorized access, and suspicious perimeter activity, enabling faster response and preventing incidents.",
      icon: FaLock,
      videoKey: "securityVideo",
      status: "active",
    },
  ],
};

// ============================================================================
// FLEET-WIDE RISK SECTION
// ============================================================================
const fleetRiskData = {
  heading: "Fleet-Wide Risk Context That Drives Action",
  description: "All module insights from every vessel are consolidated into a single dashboard and reflected in the FleetVision Score. This provides a fleet-wide view of how operations are being performed across individual vessels and the fleet as a whole.",
  imageUrl: mediaArray.dashboardImage,
};

// ============================================================================
// LIVE OPERATIONS SECTION
// ============================================================================
const liveOperationsData = {
  heading: "FleetVision in live Maritime Operations",
  description: "Deployed across hundreds of vessels and processing billions of hours of onboard video annually, FleetVision operates continuously during normal operations. As a result, operators begin to see:",
  bulletPoints: [
    "Earlier visibility into execution as procedures start to drift",
    "Fewer surprises during inspections, investigations, and operational reviews",
    "Clearer prioritization across vessels based on observed risk, not assumptions",
    "More consistent follow-up and correction from ship to shore",
    "Measurable reductions in high-risk behaviors over time",
  ],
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
export default function FleetVisionPage() {
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [activeModule, setActiveModule] = useState<number | null>(null);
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

  const toggleModuleVideo = (index: number, videoRef: React.RefObject<HTMLVideoElement | null>) => {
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
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative py-20 min-h-screen flex items-center overflow-hidden" style={{ backgroundColor: BG_LIGHT }}>
        <div className="absolute inset-0 z-0">
          <video ref={heroVideoRef} autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src={mediaArray.heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2B4A]/90 to-[#0B2B4A]/70"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">FleetVision™ | AI-Powered Maritime Operations Platform</h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">FleetVision transforms onboard video into actionable insight for better execution and lower risk.</p>
            <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: ACCENT_COLOR }}>
              Book a demo <FaArrowRight />
            </Link>
          </div>
          <button onClick={toggleHeroVideo} className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition z-20">
            {isHeroVideoPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
          </button>
        </div>
      </section>

      {/* ===== PARTNERS SECTION ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-10" style={{ color: PRIMARY_COLOR }}>{partnersData.heading}</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {partnersData.logos.map((logo, idx) => (
              <img key={idx} src={logo} alt={`Partner ${idx + 1}`} className="h-10 w-auto grayscale hover:grayscale-0 transition" />
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* ===== MODULES SECTION (6 modules grid) ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{modulesData.heading}</h2>
            <p className="text-lg text-gray-600">{modulesData.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modulesData.modules.map((module, idx) => {
              const Icon = module.icon;
              const videoRef = useRef<HTMLVideoElement>(null);
              const isPlaying = videoStates[idx];
              return (
                <motion.div 
                  key={idx} 
                  whileHover={{ y: -8 }} 
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
                  onMouseEnter={() => setActiveModule(idx)}
                  onMouseLeave={() => setActiveModule(null)}
                >
                  <div className="relative h-48 overflow-hidden bg-gray-900">
                    <video ref={videoRef} autoPlay loop muted playsInline className="w-full h-full object-cover">
                      <source src={mediaArray[module.videoKey as keyof typeof mediaArray]} type="video/mp4" />
                    </video>
                    <button 
                      onClick={() => toggleModuleVideo(idx, videoRef)} 
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition"
                    >
                      {isPlaying ? <FaPause className="text-white text-xs" /> : <FaPlay className="text-white ml-0.5 text-xs" />}
                    </button>
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                      <span className="text-xs font-semibold" style={{ color: PRIMARY_COLOR }}>{module.title}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: ACCENT_COLOR + "15" }}>
                        <Icon size={20} style={{ color: ACCENT_COLOR }} />
                      </div>
                      <h3 className="text-xl font-bold" style={{ color: PRIMARY_COLOR }}>{module.title}</h3>
                      {module.status === "soon" && (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Soon</span>
                      )}
                    </div>
                    <p className="text-gray-700 font-medium mb-2">{module.description}</p>
                    <p className="text-gray-500 text-sm">{module.detail}</p>
                    {module.ctaText && (
                      <Link href="/contact" className="inline-flex items-center gap-1 mt-4 text-sm font-semibold hover:gap-2 transition-all" style={{ color: ACCENT_COLOR }}>
                        {module.ctaText} <FaArrowRight size={10} />
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== FLEET-WIDE RISK SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{fleetRiskData.heading}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{fleetRiskData.description}</p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <img src={fleetRiskData.imageUrl} alt="FleetVision Dashboard" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== LIVE OPERATIONS SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">{liveOperationsData.heading}</h2>
            <p className="text-gray-300 text-lg mb-8">{liveOperationsData.description}</p>
            <ul className="space-y-3 text-left max-w-2xl mx-auto">
              {liveOperationsData.bulletPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-200">
                  <FaCheckCircle className="mt-1 text-green-400 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition hover:scale-105" style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}>
                Book a demo <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== TRUST BADGES SECTION ===== */}
      <FadeInUp className="py-8" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="flex justify-center items-center gap-8">
            <img src={mediaArray.gdprBadge} alt="GDPR Compliant" className="h-12 w-auto" />
            <img src={mediaArray.isoBadge} alt="ISO 27001 Certified" className="h-12 w-auto" />
          </div>
        </div>
      </FadeInUp>

    </div>
  );
}