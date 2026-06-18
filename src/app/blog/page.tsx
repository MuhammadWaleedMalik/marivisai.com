"use client";

import Link from "next/link";
import { FaArrowRight, FaCalendarAlt, FaUser } from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";

export default function BlogPage() {
  const posts = [
    {
      title: "The Shift from Reactive to Proactive Maritime Safety",
      excerpt: "How real-time AI visibility is changing the way fleet managers approach operational risk.",
      author: "Dr. Elena Stavros",
      date: "May 10, 2024",
      image: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/699896021fcf1964d046c23d_prime.avif"
    },
    {
      title: "Detecting Early Warning Signs in the Engine Room",
      excerpt: "A deep dive into how FleetVision's technical module prevents catastrophic failures.",
      author: "Marc Jensen",
      date: "May 5, 2024",
      image: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/6998950ccd015cef68b29a56_riotinto.avif"
    },
    {
      title: "Why Bridge Discipline is the Key to Collision Prevention",
      excerpt: "Analyzing the human factors that lead to navigational incidents and how AI helps.",
      author: "Capt. Sarah Chen",
      date: "April 28, 2024",
      image: "https://cdn.prod.website-files.com/698f21e57ec0d611092169fd/699895be166b1043f42540ad_capital.avif"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_LIGHT }}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">marivisai <span style={{ color: ACCENT_COLOR }}>Blog.</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Perspectives on risk, safety, and performance from the front lines of maritime innovation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <div key={i} className="group bg-white/5 rounded-[2.5rem] border border-white/10 overflow-hidden hover:border-[#00B4D8]/30 transition-all duration-300">
              <div className="h-64 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100" />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 uppercase tracking-widest font-bold">
                  <span className="flex items-center gap-1"><FaCalendarAlt /> {post.date}</span>
                  <span className="flex items-center gap-1"><FaUser /> {post.author}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-[#00B4D8] transition-colors">{post.title}</h3>
                <p className="text-gray-400 mb-8 line-clamp-3">{post.excerpt}</p>
                <Link href="#" className="inline-flex items-center gap-2 text-sm font-bold text-[#00B4D8] uppercase tracking-widest">
                  Read Article <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
