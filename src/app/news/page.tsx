"use client";

import Link from "next/link";
import { FaArrowRight, FaRegNewspaper, FaCalendarAlt } from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";

export default function NewsPage() {
  const news = [
    {
      title: "marivisai Announces Strategic Partnership with Global Maritime Group",
      date: "May 12, 2024",
      category: "Partnership",
      excerpt: "The partnership aims to deploy FleetVision™ across 150 tankers to enhance environmental compliance."
    },
    {
      title: "FleetVision™ Receives 'Best Safety Innovation' Award at Maritime 2024",
      date: "May 1, 2024",
      category: "Award",
      excerpt: "The platform was recognized for its impact on reducing bridge-related navigational risks."
    },
    {
      title: "marivisai Closes $50M Series B to Accelerate AI Research",
      date: "April 15, 2024",
      category: "Company",
      excerpt: "The funding will be used to expand the engineering team and launch the new Cargo monitoring module."
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_LIGHT }}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">News & <span style={{ color: ACCENT_COLOR }}>Updates.</span></h1>
          <p className="text-xl text-gray-300 leading-relaxed">The latest announcements, partnerships, and milestones from marivisai.</p>
        </div>

        <div className="space-y-8">
          {news.map((item, i) => (
            <div key={i} className="group p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:border-[#00B4D8]/30 transition-all duration-300">
              <div className="flex flex-wrap gap-4 mb-4">
                <span className="text-xs font-bold text-[#00B4D8] border border-[#00B4D8]/30 px-3 py-1 rounded-full uppercase tracking-widest">{item.category}</span>
                <span className="text-xs font-bold text-gray-500 flex items-center gap-2 uppercase tracking-widest"><FaCalendarAlt /> {item.date}</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-[#00B4D8] transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">{item.excerpt}</p>
              <Link href="#" className="inline-flex items-center gap-2 text-sm font-bold text-[#00B4D8] uppercase tracking-widest">
                Read Press Release <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
