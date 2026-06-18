"use client";

import { motion } from "framer-motion";

const BG_DARK = "#0D1424";
const ACCENT_COLOR = "#00B4D8";

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_DARK }}>
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-invert prose-slate max-w-none"
        >
          <h1 className="text-5xl font-bold mb-10 text-white">Terms of <span style={{ color: ACCENT_COLOR }}>Service.</span></h1>
          
          <div className="mt-16 space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">1. Acceptance of Terms</h2>
              <p className="text-gray-400 leading-relaxed">By accessing or using the marivisai FleetVision™ platform, you agree to be bound by these Terms of Service and all applicable maritime laws and regulations.</p>
            </section>
            
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">2. Service Description</h2>
              <p className="text-gray-400 leading-relaxed">marivisai provides AI-powered maritime intelligence services designed to enhance safety and operational efficiency. Services are provided on a subscription basis.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-6">3. User Obligations</h2>
              <p className="text-gray-400 leading-relaxed">Users are responsible for maintaining the confidentiality of their credentials and ensuring that all onboard data collection complies with local and international crew privacy regulations.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
