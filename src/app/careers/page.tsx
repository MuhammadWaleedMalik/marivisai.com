"use client";

import Link from "next/link";
import { FaArrowRight, FaBullhorn, FaBriefcase, FaGlobeAmericas } from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";

export default function CareersPage() {
  const jobs = [
    { title: "AI Research Engineer", dept: "Engineering", loc: "Oslo, Norway / Remote" },
    { title: "Senior Product Designer", dept: "Product", loc: "London, UK / Remote" },
    { title: "Maritime Solutions Consultant", dept: "Sales", loc: "Singapore" },
    { title: "Customer Success Manager", dept: "Operations", loc: "Athens, Greece" }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_LIGHT }}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Join the <span style={{ color: ACCENT_COLOR }}>Future.</span></h1>
          <p className="text-xl text-gray-300 leading-relaxed">Help us build the intelligence that protects the global fleet. We are looking for innovators, mariners, and engineers to join our mission.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {[
            { icon: FaBullhorn, title: "Mission Driven", desc: "Work on technology that has a real-world impact on safety and the environment." },
            { icon: FaGlobeAmericas, title: "Global Team", desc: "Collaborate with experts from Oslo to Singapore in a truly international culture." }
          ].map((item, i) => (
            <div key={i} className="p-10 rounded-[3rem] bg-white/5 border border-white/10">
              <item.icon className="text-4xl mb-6" style={{ color: ACCENT_COLOR }} />
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-white mb-10">Open Positions</h2>
        <div className="space-y-4">
          {jobs.map((job, i) => (
            <Link key={i} href="#" className="group flex flex-col md:flex-row md:items-center justify-between p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#00B4D8]/30 transition-all">
              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#00B4D8] transition-colors">{job.title}</h3>
                <div className="flex gap-4 mt-2">
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1"><FaBriefcase className="text-xs" /> {job.dept}</span>
                  <span className="text-sm font-bold text-[#00B4D8] uppercase tracking-widest flex items-center gap-1"><FaGlobeAmericas className="text-xs" /> {job.loc}</span>
                </div>
              </div>
              <div className="mt-6 md:mt-0 flex items-center gap-2 text-sm font-bold text-[#00B4D8] uppercase tracking-widest">
                Apply Now <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
