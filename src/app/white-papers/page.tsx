"use client";

import Link from "next/link";
import { FaArrowRight, FaFilePdf, FaDownload } from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";

export default function WhitePapersPage() {
  const papers = [
    {
      title: "The ROI of Maritime AI",
      desc: "Quantifying the economic impact of real-time risk reduction across container and tanker fleets.",
      pages: "24 Pages",
      date: "2024 Research"
    },
    {
      title: "Reducing Engine Room Fires",
      desc: "An analysis of 1.2 billion hours of operational video to identify early indicators of thermal anomalies.",
      pages: "18 Pages",
      date: "2024 Technical Report"
    },
    {
      title: "Bridge Discipline & Collision Risk",
      desc: "Linking watchkeeping behavior to navigational near-misses through objective video evidence.",
      pages: "32 Pages",
      date: "2023 Study"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_LIGHT }}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">White <span style={{ color: ACCENT_COLOR }}>Papers.</span></h1>
          <p className="text-xl text-gray-300 leading-relaxed">Deep research and technical analysis on the future of maritime safety and operational intelligence.</p>
        </div>

        <div className="space-y-8">
          {papers.map((paper, i) => (
            <div key={i} className="group flex flex-col md:flex-row gap-8 items-center p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:border-[#00B4D8]/30 transition-all duration-300">
              <div className="w-24 h-24 rounded-2xl bg-[#00B4D8]/10 flex items-center justify-center text-[#00B4D8] text-4xl group-hover:scale-110 transition-transform">
                <FaFilePdf />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-3">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{paper.date}</span>
                  <span className="text-xs font-bold text-[#00B4D8] uppercase tracking-widest">{paper.pages}</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-[#00B4D8] transition-colors">{paper.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{paper.desc}</p>
              </div>
              <button className="flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-[#0B2B4A] transition-all hover:scale-105 active:scale-95" style={{ backgroundColor: ACCENT_COLOR }}>
                Download <FaDownload />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
