import React from 'react';
import Link from 'next/link';
import { RiShip2Fill, RiLinkedinBoxFill, RiTwitterXFill } from 'react-icons/ri';
import { db } from '@/lib/db';

const footerLinks = [
  {
    title: 'Solutions',
    links: [
      { name: 'Safety & Risk', href: '/solutions/safety-risk' },
      { name: 'Security', href: '/solutions/security' },
      { name: 'Efficiency', href: '/solutions/efficiency' },
    ],
  },
  {
    title: 'Product',
    links: [
      { name: 'FleetVision Platform', href: '/fleetvision' },
      { name: 'Bridge', href: '/fleetvision/bridge' },
      { name: 'Safety', href: '/fleetvision/safety' },
      { name: 'Technical', href: '/fleetvision/technical' },
      { name: 'Security', href: '/fleetvision/security' },
      { name: 'MARPOL', href: '/fleetvision/marpol' },
      { name: 'Cargo', href: '/early-access', badge: 'SOON' },
    ],
  },
  {
    title: 'Insights',
    links: [
      { name: 'Blog', href: '/blog' },
      { name: 'White Papers', href: '/white-papers' },
      { name: 'News & Events', href: '/news' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
    ],
  },
];

const Footer = async () => {
  let contact;
  try {
    contact = (await db.getContactInfo());
  } catch (err) {
    // Fallback if read fails during build
    contact = {
      supportEmail: 'contact@marivisai.invalid',
      bostonAddress: '1340 Centre St., Suite 212\nNewton, MA 02459',
      singaporeAddress: '160 Robinson Road, #14-04 SBF\nCentre, Singapore 068914'
    };
  }

  return (
    <footer className="bg-[#060b13] border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Logo and Social */}
          <div className="lg:col-span-3 space-y-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="text-[#00e5ff] text-3xl">
                <RiShip2Fill />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                marivisai
              </span>
            </Link>
            
            <div className="flex gap-4">
              <Link href="#" className="text-slate-400 hover:text-white text-2xl">
                <RiLinkedinBoxFill />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-white text-2xl">
                <RiTwitterXFill />
              </Link>
            </div>

            {/* Compliance Badges */}
            <div className="flex gap-4 pt-10">
              <div className="border border-white/10 rounded-lg p-3 w-16 h-16 flex flex-col items-center justify-center">
                <span className="text-[8px] font-bold text-slate-400 mb-1">GDPR</span>
                <div className="w-6 h-6 border-2 border-[#00e5ff] rounded-full relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1 h-1 bg-[#00e5ff] rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="border border-white/10 rounded-lg p-3 w-16 h-16 flex flex-col items-center justify-center">
                <span className="text-[8px] font-bold text-slate-400 mb-1">ISO</span>
                <span className="text-[10px] font-bold text-white">27001</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerLinks.map((column) => (
              <div key={column.title} className="space-y-4">
                <h4 className="text-white font-bold text-sm tracking-wide uppercase">{column.title}</h4>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-slate-400 hover:text-[#00e5ff] text-sm transition-colors flex items-center gap-2">
                        {link.name}
                        {link.badge && (
                          <span className="text-[8px] bg-[#00e5ff] text-black px-1 rounded font-bold">
                            {link.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact and Addresses */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h4 className="text-[#00e5ff] font-bold text-sm tracking-wide mb-4">Global Support</h4>
              <div className="space-y-6 text-sm text-slate-400">
                <div>
                  <p className="font-bold text-white mb-1">Boston HQ</p>
                  <p className="whitespace-pre-line">{contact.bostonAddress}</p>
                </div>
                <div>
                  <p className="font-bold text-white mb-1">Singapore APAC</p>
                  <p className="whitespace-pre-line">{contact.singaporeAddress}</p>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <p className="font-bold text-white mb-1">Support Email</p>
                  <p className="text-[#00e5ff] break-all">{contact.supportEmail}</p>
                </div>
              </div>
            </div>

            <Link href="/contact" className="inline-block w-full text-center py-4 rounded-xl bg-white text-black font-bold hover:bg-slate-200 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © Copyright 2026 marivisai Systems Inc.
          </p>
          <div className="flex gap-6">
            <Link href="/terms" className="text-slate-500 hover:text-white text-sm">Terms of Service</Link>
            <Link href="/privacy" className="text-slate-500 hover:text-white text-sm">Privacy Policy</Link>
            <Link href="/cookies" className="text-slate-500 hover:text-white text-sm">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

