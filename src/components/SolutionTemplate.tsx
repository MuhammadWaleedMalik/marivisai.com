import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface SolutionPageProps {
  title: string;
  subtitle: string;
  description: string;
  features: { title: string; desc: string }[];
  accentColor?: string;
}

const SolutionTemplate = ({ title, subtitle, description, features, accentColor = "#00e5ff" }: SolutionPageProps) => {
  return (
    <div className="bg-[#060b13] min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="max-w-4xl mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-400 text-sm font-semibold mb-8">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }}></span>
            Solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-3xl bg-[#0a111c] border border-white/5 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-6 text-white/5 transition-transform group-hover:scale-110">
                <ShieldCheck size={120} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed relative z-10">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="rounded-[3rem] bg-gradient-to-br from-[#0a111c] to-[#060b13] border border-white/5 p-12 md:p-20 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Ready to see it in action?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-10 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-slate-200 transition-all">
              Book a Demo
            </button>
            <button className="px-10 py-4 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-white/5 transition-all flex items-center gap-2">
              Contact Sales <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionTemplate;
