"use client";

import { motion } from "framer-motion";

const BG_DARK = "#0D1424";
const ACCENT_COLOR = "#00B4D8";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_DARK }}>
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-invert prose-slate max-w-none"
        >
          <h1 className="text-5xl font-bold mb-10 text-white">Privacy <span style={{ color: ACCENT_COLOR }}>Policy.</span></h1>
          <p className="text-xl text-gray-300 leading-relaxed">Your privacy and the security of your operational data are our highest priorities. This policy explains how marivisai collects, uses, and protects your information.</p>
          
          <div className="mt-16 space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">1. Data Collection</h2>
              <p className="text-gray-400 leading-relaxed">We collect operational data, including onboard video feeds, for the sole purpose of providing safety and risk intelligence. All data is processed using edge AI to minimize bandwidth and enhance security.</p>
            </section>
            
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">2. Data Security</h2>
              <p className="text-gray-400 leading-relaxed">marivisai employs industry-leading encryption and security protocols (ISO 27001) to ensure your data remains protected at all times, both in transit and at rest.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-6">3. Use of Information</h2>
              <p className="text-gray-400 leading-relaxed">Information collected is used strictly to generate risk signals, provide behavioral analytics, and improve the safety performance of your fleet.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
