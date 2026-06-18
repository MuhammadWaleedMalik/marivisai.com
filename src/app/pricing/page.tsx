"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const BG_DARK = "#0D1424";
const ACCENT_COLOR = "#00e5ff";

const tiers = [
  {
    name: 'Basic',
    price: '$19',
    description: 'Essential real-time tracking for small ship operations.',
    features: [
      'Real-time vessel location tracking',
      'Basic navigation drift warnings',
      'Daily safety summary reports',
      'Email customer support',
      'Up to 2 active vessels'
    ],
    slug: 'basic',
    popular: false,
  },
  {
    name: 'Standard',
    price: '$49',
    description: 'Comprehensive risk and efficiency monitoring for growing fleets.',
    features: [
      'Advanced safety & hazard warnings',
      'Bridge navigation compliance tracking',
      'Fuel & operational efficiency analytics',
      'Priority 24/7 email & phone support',
      'Up to 10 active vessels',
      'Weekly automated compliance logs'
    ],
    slug: 'standard',
    popular: true,
  },
  {
    name: 'Premium',
    price: '$99',
    description: 'Full FleetVision intelligence platform with predictive safety controls.',
    features: [
      'Predictive safety & failure controls',
      'Complete MARPOL regulatory monitoring',
      'Real-time bridge video diagnostics (AI-powered)',
      'Dedicated maritime compliance architect',
      'Unlimited vessels',
      'API integrations with existing ship logs'
    ],
    slug: 'premium',
    popular: false,
  },
];

export default function PricingPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleSelectPackage = (slug: string) => {
    if (!user) {
      router.push(`/login?redirect=/checkout?plan=${slug}`);
      return;
    }
    if (user.role === 'admin') {
      return; // Admin shouldn't proceed
    }
    router.push(`/checkout?plan=${slug}`);
  };

  return (
    <div className="min-h-screen py-24 relative overflow-hidden" style={{ backgroundColor: BG_DARK }}>
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] rounded-full blur-[150px] bg-[#00e5ff]/5" />
        <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] rounded-full blur-[150px] bg-[#0B2B4A]/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
          >
            Predictive Intelligence. <span className="text-[#00e5ff]">Flexible Pricing.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            Scale FleetVision™ across your ship management operations. Select a package tailored to your compliance, safety, and efficiency targets.
          </motion.p>
        </div>

        {user && user.role === 'admin' && (
          <div className="max-w-md mx-auto mb-10 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-300">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span className="text-sm">You are logged in as <strong>Admin</strong>. Subscription purchasing is disabled.</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col relative rounded-[2rem] p-8 bg-[#0a111c]/60 border backdrop-blur-sm transition-all duration-300 ${
                tier.popular 
                  ? 'border-[#00e5ff] shadow-[0_0_30px_rgba(0,229,255,0.15)] md:scale-105' 
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {tier.popular && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-[#00e5ff] text-[#060b13] text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full">
                  Most Popular
                </span>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-sm text-slate-400 min-h-[40px]">{tier.description}</p>
                <div className="flex items-baseline gap-1 mt-6">
                  <span className="text-5xl font-extrabold text-white">{tier.price}</span>
                  <span className="text-slate-400 text-sm">/ month</span>
                </div>
              </div>

              <div className="space-y-4 my-8 flex-1">
                <h4 className="text-xs uppercase font-bold tracking-wider text-slate-500">Includes:</h4>
                <ul className="space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-[#00e5ff] mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {loading ? (
                <div className="w-full h-14 rounded-2xl bg-white/5 animate-pulse" />
              ) : user && user.role === 'admin' ? (
                <button
                  disabled
                  className="w-full py-4 px-6 rounded-2xl font-bold text-slate-500 bg-white/5 border border-white/5 cursor-not-allowed text-center"
                >
                  Disabled for Admin
                </button>
              ) : user && user.package === tier.slug ? (
                <div className="w-full py-4 px-6 rounded-2xl font-bold bg-[#00e5ff]/10 border border-[#00e5ff] text-[#00e5ff] text-center">
                  Current Package {user.packageStatus === 'seized' ? '(Suspended)' : ''}
                </div>
              ) : (
                <button
                  onClick={() => handleSelectPackage(tier.slug)}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-center transition-all hover:scale-[1.02] active:scale-[0.98] ${
                    tier.popular
                      ? 'bg-[#00e5ff] text-[#060b13] hover:bg-[#33ebff]'
                      : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {user ? 'Select Package' : 'Sign In to Choose'}
                </button>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16 text-slate-400 text-sm">
          Have a larger fleet? <Link href="/contact" className="text-[#00e5ff] font-semibold hover:underline">Contact our enterprise sales team</Link> for customized setups.
        </div>
      </div>
    </div>
  );
}
