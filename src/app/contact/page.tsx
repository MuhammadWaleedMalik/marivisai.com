"use client";

import { motion } from "framer-motion";
import { FaArrowRight, FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_LIGHT = "#0D1424";

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_LIGHT }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Let's <span style={{ color: ACCENT_COLOR }}>Connect.</span></h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-12">Have questions about how marivisai can transform your fleet operations? Our team of maritime experts is ready to help.</p>
            
            <div className="space-y-8">
              {[
                { icon: FaEnvelope, title: "Email Us", val: "contact@marivisai.invalid" },
                { icon: FaPhone, title: "Call Us", val: "+1 (800) MARI-AI-1" },
                { icon: FaMapMarkerAlt, title: "Global Headquarters", val: "marivisai Innovation Center, Oslo, Norway" }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl" style={{ color: ACCENT_COLOR }}>
                    <item.icon />
                  </div>
                  <div>
                    <h4 className="text-gray-400 font-bold text-sm uppercase tracking-widest mb-1">{item.title}</h4>
                    <p className="text-white text-xl font-medium">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-10 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00B4D8] outline-none" />
                <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00B4D8] outline-none" />
              </div>
              <input type="email" placeholder="Work Email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00B4D8] outline-none" />
              <input type="text" placeholder="Company Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00B4D8] outline-none" />
              <textarea rows={4} placeholder="How can we help you?" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00B4D8] outline-none resize-none"></textarea>
              <button className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02]" style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}>
                Send Message <FaArrowRight />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
