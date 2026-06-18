import React from 'react';
import { Mail, Ship } from 'lucide-react';

const EarlyAccessPage = () => {
  return (
    <div className="bg-[#060b13] min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-24 h-24 rounded-full bg-[#00e5ff]/10 flex items-center justify-center text-[#00e5ff] mx-auto mb-10">
            <Ship size={48} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Cargo Monitoring</h1>
          <p className="text-[#00e5ff] text-xl font-bold mb-10 uppercase tracking-widest">Early Access Program</p>
          <p className="text-xl text-slate-400 mb-16 leading-relaxed">
            We are currently developing advanced AI capabilities for real-time cargo monitoring and risk assessment. Join our early access program to be among the first to deploy these features across your fleet.
          </p>

          <div className="bg-[#0a111c] p-10 md:p-12 rounded-[3rem] border border-white/5 text-left">
            <h3 className="text-2xl font-bold text-white mb-8">Request Early Access</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" className="w-full bg-[#060b13] border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#00e5ff]" placeholder="Full Name" />
                <input type="email" className="w-full bg-[#060b13] border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#00e5ff]" placeholder="Work Email" />
              </div>
              <input type="text" className="w-full bg-[#060b13] border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#00e5ff]" placeholder="Company Name" />
              <textarea rows={4} className="w-full bg-[#060b13] border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#00e5ff]" placeholder="Tell us about your cargo monitoring needs"></textarea>
              <button className="w-full py-5 rounded-2xl bg-[#00e5ff] text-black font-bold text-lg hover:bg-[#00d2ff] transition-colors">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarlyAccessPage;
