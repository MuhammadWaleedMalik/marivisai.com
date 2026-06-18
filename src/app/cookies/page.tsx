"use client";

import { motion } from "framer-motion";

const BG_DARK = "#0D1424";
const ACCENT_COLOR = "#00B4D8";

export default function CookiesPage() {
  return (
    <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: BG_DARK }}>
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-invert prose-slate max-w-none"
        >
          <h1 className="text-5xl font-bold mb-10 text-white">Cookie <span style={{ color: ACCENT_COLOR }}>Policy.</span></h1>
          
          <div className="mt-16 space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">What are Cookies?</h2>
              <p className="text-gray-400 leading-relaxed">Cookies are small text files that are stored on your device when you visit our website. They help us provide a better, more personalized experience.</p>
            </section>
            
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">How We Use Them</h2>
              <p className="text-gray-400 leading-relaxed">We use essential cookies to keep you logged in and functional cookies to remember your dashboard preferences. Analytical cookies help us understand how you interact with our platform.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-6">Your Choices</h2>
              <p className="text-gray-400 leading-relaxed">You can manage your cookie preferences through your browser settings or our built-in consent manager. Note that disabling essential cookies may impact platform functionality.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
