"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  FaArrowRight, FaPlay, FaPause, FaShieldAlt, FaShip,
  FaTools, FaLock, FaGlobe, FaBox, FaStar, FaQuoteLeft,
  FaChevronLeft, FaChevronRight
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";
const BG_WHITE = "#FFFFFF";
const BG_DARK = "#0F172A";

// ============================================================================
// CENTRALIZED IMAGE ARRAY
// ============================================================================
const imagesArray = {
  heroVideo: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69ce79749592805113be7385_shipin-hero-motion3_mp4.mp4",
  partner1: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/699895be166b1043f42540ad_capital.avif",
  partner2: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/699895d03f4460a4703ff2cd_hafnia.avif",
  partner3: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/69989611c58ad7bd4ff471ca_spring.avif",
  partner4: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/6998961efc0cc764090e534e_nykline.avif",
  partner5: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/6998950ccd015cef68b29a56_riotinto.avif",
  partner6: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/69baf56b50b9892be6eeaaea_laskaridisnew.webp",
  partner7: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/699896021fcf1964d046c23d_prime.avif",
  partner8: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/69989611c58ad7bd4ff471ca_spring.avif",
  page4Image: "/1.png",
  page5Image: "/2.png",
  page6Image: "/3.png",
  testimonial1: "https://randomuser.me/api/portraits/men/32.jpg",
  testimonial2: "https://randomuser.me/api/portraits/men/45.jpg",
  testimonial3: "https://randomuser.me/api/portraits/men/68.jpg",
  testimonial4: "https://randomuser.me/api/portraits/men/22.jpg",
  demoBg: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97/699329658bbfc2a775b6f83c_c0cbd5f14fbce5248d6aae7958a81337_Cta%20banner.avif",
};

// ============================================================================
// PAGE 1: HERO WITH VIDEO (Text Left, Video Right)
// ============================================================================
const heroData = {
  heading: "Powering the Connected Ship",
  description: "Turn onboard video into real-time actionable intelligence that prevents incidents, improves visibility, and elevates your safety culture fleet-wide.",
  ctaText: "Book a demo",
  ctaLink: "/demo",
  secondaryCta: "See the Platform",
  secondaryLink: "/platform",
  videoUrl: imagesArray.heroVideo,
};

// ============================================================================
// PAGE 2: TRUSTED PARTNERS (Two rows)
// ============================================================================
const partnersData = {
  heading: "Supporting safety operations across the world's largest fleets",
  partners: [
    { name: "Partner 1", logo: imagesArray.partner1 },
    { name: "Partner 2", logo: imagesArray.partner2 },
    { name: "Partner 3", logo: imagesArray.partner3 },
    { name: "Partner 4", logo: imagesArray.partner4 },
    { name: "Partner 5", logo: imagesArray.partner5 },
    { name: "Partner 6", logo: imagesArray.partner6 },
    { name: "Partner 7", logo: imagesArray.partner7 },
    { name: "Partner 8", logo: imagesArray.partner8 },
  ],
};

// ============================================================================
// PAGE 3: SOLUTIONS CARDS (3 in one row)
// ============================================================================
const solutionsData = {
  heading: "Maritime Losses Are Preventable. Few Are Caught Early Enough.",
  subheading: "FleetVision transforms everyday vessel activity into structured operational evidence, enabling measurable prevention at scale.",
  cards: [
    {
      icon: FaShieldAlt,
      title: "Detect early risk signals before they escalate",
      description: "Identify unsafe behaviors and operational conditions in real time to prevent incidents, injuries, and claims before they occur.",
      ctaText: "Learn More",
      ctaLink: "/solutions/risk-detection",
    },
    {
      icon: FaShip,
      title: "Protect vessels, crews, and operations",
      description: "Detect unauthorized access, monitor critical areas onboard, and maintain continuous awareness across voyages and port operations.",
      ctaText: "Learn More",
      ctaLink: "/solutions/protection",
    },
    {
      icon: FaTools,
      title: "Improve performance across daily operations",
      description: "Ensure procedures are followed consistently, identify inefficiencies, and improve how work is executed across the fleet.",
      ctaText: "Learn More",
      ctaLink: "/solutions/performance",
    },
  ],
};

// ============================================================================
// PAGE 4: HEADING, SUBHEADING, VIDEO LEFT, IMAGE RIGHT
// ============================================================================
const page4Data = {
  heading: "Real-Time Risk Intelligence",
  subheading: "See threats before they become incidents",
  description: "FleetVision's advanced AI analyzes onboard video feeds in real-time, detecting unsafe behaviors, unauthorized access, and operational risks instantly.",
  videoUrl: "https://cdn.prod.website-files.com/698dd9b3eea28fce73f88c97%2F69ce79749592805113be7385_shipin-hero-motion3_mp4.mp4",
  imageUrl: imagesArray.page4Image,
};

// ============================================================================
// PAGE 5: HEADING, SUBHEADING, AND IMAGE
// ============================================================================
const page5Data = {
  heading: "Fleet-Wide Operational Visibility",
  subheading: "One dashboard. Complete control.",
  description: "Monitor your entire fleet from a single pane of glass. Compare vessel performance, track risk metrics, and make data-driven decisions.",
  imageUrl: imagesArray.page5Image,
};

// ============================================================================
// PAGE 6: FULL WIDTH IMAGE
// ============================================================================
const page6Data = {
  imageUrl: imagesArray.page6Image,
  alt: "Fleet Vision Platform Overview",
};

// ============================================================================
// PAGE 7: HORIZONTAL SCROLLER OF TESTIMONIALS
// ============================================================================
const testimonialsData = [
  {
    quote: "FleetVision™ closes the ship-to-shore gap—a bridge between office and ship for better interaction and support.",
    author: "Colin Gillespie",
    title: "Global Head of Loss Prevention",
    imageKey: "testimonial1",
  },
  {
    quote: "We saw our overall KPIs rise, taper, and then bounce back once we reengaged ships—evidence FleetVision™ helps sustain a proactive safety culture across the fleet.",
    author: "Torbjorn Dimblad",
    title: "Chief Information Officer",
    imageKey: "testimonial2",
  },
  {
    quote: "Tufton's journey with Shipln's FleetVision™ has been transformative. With a full fleet deployment, we've seamlessly integrated the platform into our operations, enabling real-time insights and enhanced coordination across our entire fleet.",
    author: "Captain VS Parani",
    title: "Vice President - Marine",
    imageKey: "testimonial3",
  },
  {
    quote: "FleetVision™ closes the ship-to-shore gap—a bridge between office and ship for better interaction and support. The platform has revolutionized how we manage safety across our vessels.",
    author: "Colin Gillespie",
    title: "Global Head of Loss Prevention",
    imageKey: "testimonial4",
  },
];

// ============================================================================
// PAGE 8: DEMO CTA WITH BACKGROUND IMAGE (Dark background, light text)
// ============================================================================
const demoData = {
  heading: "Turn Visibility Into Risk Reduction",
  description: "FleetVision transforms everyday operations into measurable control across the fleet, helping operators prevent high-impact incidents before they escalate.",
  ctaText: "Book a demo",
  ctaLink: "/demo",
  backgroundImageUrl: imagesArray.demoBg,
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

function Marquee({ children }: { children: React.ReactNode }) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;
    let scrollAmount = 0;
    const scrollWidth = marquee.scrollWidth / 2;
    const animate = () => {
      scrollAmount += 0.5;
      if (scrollAmount >= scrollWidth) scrollAmount = 0;
      if (marquee) marquee.scrollLeft = scrollAmount;
      requestAnimationFrame(animate);
    };
    const animation = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animation);
  }, []);

  return (
    <div ref={marqueeRef} className="overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
      <div className="flex gap-8 w-max py-4">
        {children}
        {children}
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isPage4VideoPlaying, setIsPage4VideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const page4VideoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const togglePage4Video = () => {
    if (page4VideoRef.current) {
      if (isPage4VideoPlaying) {
        page4VideoRef.current.pause();
      } else {
        page4VideoRef.current.play();
      }
      setIsPage4VideoPlaying(!isPage4VideoPlaying);
    }
  };

  return (
    <div className="min-h-screen">

      {/* ===== PAGE 1: HERO WITH VIDEO (Text Left, Video Right) ===== */}
      <section className="py-20 min-h-screen flex items-center" style={{ backgroundColor: "#0D1424" }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ color: "white" }}>{heroData.heading}</h1>
              <p className="text-xl text-gray-100 mb-8 leading-relaxed">{heroData.description}</p>
              <div className="flex flex-wrap gap-4">
                <Link href={heroData.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: ACCENT_COLOR }}>
                  {heroData.ctaText} <FaArrowRight />
                </Link>
                <Link href={heroData.secondaryLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold border-2 transition hover:bg-gray-50" style={{ borderColor: "white", color: "white" }}>
                  {heroData.secondaryCta}
                </Link>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <video ref={videoRef} autoPlay loop muted playsInline className="w-full h-auto">
                <source src={heroData.videoUrl} type="video/mp4" />
              </video>
              <button onClick={toggleVideo} className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition">
                {isVideoPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 2: TRUSTED PARTNERS (Two rows) ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-10" style={{ color: "white" }}>{partnersData.heading}</h2>
          <Marquee>
            <div className="flex gap-16 items-center">
              {partnersData.partners.map((partner, idx) => (
                <img key={idx} src={partner.logo} alt={partner.name} className="h-10 w-auto grayscale hover:grayscale-0 transition" />
              ))}
            </div>
          </Marquee>
          <Marquee>
            <div className="flex gap-16 items-center">
              {partnersData.partners.map((partner, idx) => (
                <img key={idx} src={partner.logo} alt={partner.name} className="h-10 w-auto grayscale hover:grayscale-0 transition" />
              ))}
            </div>
          </Marquee>
        </div>
      </FadeInUp>

      {/* ===== PAGE 3: SOLUTIONS CARDS (3 in one row) ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: "#ffffff" }}>
        <div className="container mx-auto px-6 bg-white p-5">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{solutionsData.heading}</h2>
            <p className="text-lg text-gray-600">{solutionsData.subheading}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutionsData.cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div key={idx} whileHover={{ y: -8 }} className="bg-white border-[#00B4DE] border rounded-xl p-8 transition-all">
                  <h3 className="text-xl font-bold mb-3" style={{ color: "#00B4DE" }}>{card.title}</h3>
                  <p className="text-gray-600 mb-4">{card.description}</p>
                  <Link href={card.ctaLink} className="inline-flex items-center gap-1 font-semibold hover:gap-2 transition-all" style={{ color: ACCENT_COLOR }}>
                    {card.ctaText} <FaArrowRight size={12} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 4: HEADING, SUBHEADING, VIDEO LEFT, IMAGE RIGHT ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "white" }}>{page4Data.heading}</h2>
            <p className="text-lg text-gray-300">{page4Data.subheading}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <video ref={page4VideoRef} autoPlay loop muted playsInline className="w-full h-auto">
                <source src={page4Data.videoUrl} type="video/mp4" />
              </video>
              <button onClick={togglePage4Video} className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition">
                {isPage4VideoPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
              </button>
            </div>
            <div>
              <img src={page4Data.imageUrl} alt="Fleet Safety" className="rounded-2xl shadow-2xl w-full" />
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 5: HEADING, SUBHEADING, AND IMAGE ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{page5Data.heading}</h2>
            <p className="text-lg text-gray-600">{page5Data.subheading}</p>
            <p className="text-gray-500 mt-4">{page5Data.description}</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src={page5Data.imageUrl} alt="Fleet Operations Dashboard" className="w-full h-auto" />
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 6: FULL WIDTH IMAGE ===== */}
      <FadeInUp>
        <div className="w-full">
          <img src={page6Data.imageUrl} alt={page6Data.alt} className="w-full h-auto" />
        </div>
      </FadeInUp>

      {/* ===== PAGE 7: HORIZONTAL SCROLLER OF TESTIMONIALS ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">What Our Clients Say</h2>
          <Marquee>
            {testimonialsData.map((testimonial, idx) => (
              <div key={idx} className="w-96 bg-white rounded-xl p-6 shadow-xl mx-4 flex-shrink-0">
                <FaQuoteLeft className="text-3xl mb-4" style={{ color: ACCENT_COLOR }} />
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
                    <img src={imagesArray[testimonial.imageKey as keyof typeof imagesArray]} alt={testimonial.author} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.author}</h4>
                    <p className="text-sm text-gray-500">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      </FadeInUp>

      {/* ===== PAGE 8: DEMO CTA WITH BACKGROUND IMAGE (Dark background, light text) ===== */}
      <FadeInUp>
        <section className="relative py-24 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${demoData.backgroundImageUrl})` }}>
          <div className="absolute"></div>
          <div className="relative z-10 container w-2/3 px-6 text-left text-white">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">{demoData.heading}</h2>
            <p className="text-xl mb-8">{demoData.description}</p>
            <Link href={demoData.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition hover:scale-105" style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}>
              {demoData.ctaText} <FaArrowRight />
            </Link>
          </div>
        </section>
      </FadeInUp>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}