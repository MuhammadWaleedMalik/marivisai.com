"use client";

import { motion } from "framer-motion";
import { FaArrowRight, FaCheckCircle, FaPlayCircle } from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";

export default function DemoPage() {
  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_LIGHT }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest mb-4 inline-block" style={{ color: ACCENT_COLOR }}>Experience FleetVision™</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">See the Future of <span style={{ color: ACCENT_COLOR }}>Maritime Safety.</span></h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-12">Book a personalized demonstration to see how marivisai's AI platform can reduce risk, prevent incidents, and optimize performance across your fleet.</p>
            
            <div className="space-y-6">
              {[
                "Live walkthrough of the FleetVision™ dashboard",
                "Real-time AI detection examples (Bridge, Safety, Technical)",
                "Custom risk scoring for your specific vessel types",
                "Integration and deployment roadmap overview"
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <FaCheckCircle className="text-2xl" style={{ color: ACCENT_COLOR }} />
                  <p className="text-white text-lg font-medium">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-6">
              <div className="text-4xl" style={{ color: ACCENT_COLOR }}>
                <FaPlayCircle />
              </div>
              <div>
                <p className="text-white font-bold mb-1">Over 500+ Vessels</p>
                <p className="text-gray-400 text-sm">Already transformed by marivisai intelligence.</p>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 rounded-[3rem] bg-white shadow-2xl"
          >
            <h3 className="text-3xl font-bold mb-8 text-center" style={{ color: PRIMARY_COLOR }}>Schedule Your Demo</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 ml-1">First Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 focus:border-[#00B4D8] outline-none" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 ml-1">Last Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 focus:border-[#00B4D8] outline-none" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-500 ml-1">Work Email</label>
                <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 focus:border-[#00B4D8] outline-none" placeholder="john@company.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-500 ml-1">Fleet Size</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 focus:border-[#00B4D8] outline-none appearance-none">
                  <option>1-10 Vessels</option>
                  <option>11-50 Vessels</option>
                  <option>51-100 Vessels</option>
                  <option>100+ Vessels</option>
                </select>
              </div>
              <button className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02]" style={{ backgroundColor: ACCENT_COLOR, color: "white" }}>
                Request Demo <FaArrowRight />
              </button>
              <p className="text-center text-xs text-gray-400 mt-4">By submitting this form, you agree to our privacy policy and consent to being contacted by our sales team.</p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
