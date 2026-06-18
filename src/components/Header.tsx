"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, Menu, X, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiShip2Fill } from 'react-icons/ri';
import { useNotification } from '@/components/NotificationContext';

interface NavItem {
  name: string;
  href?: string;
  dropdown?: {
    name: string;
    desc: string;
    href: string;
    badge?: string;
  }[];
}

const navItems: NavItem[] = [
  {
    name: 'Solutions',
    dropdown: [
      { name: 'Safety & Risk', desc: 'Detect early risk signals before they escalate', href: '/solutions/safety-risk' },
      { name: 'Security', desc: 'Protect vessels, crews, and operations', href: '/solutions/security' },
      { name: 'Efficiency', desc: 'Improve performance across daily operations', href: '/solutions/efficiency' },
    ],
  },
  {
    name: 'Product',
    dropdown: [
      { name: 'FleetVision Platform', desc: 'Turn operational insight into fleet-wide action', href: '/fleetvision' },
      { name: 'Bridge', desc: 'Correct navigation drift before incidents', href: '/fleetvision/bridge' },
      { name: 'Technical', desc: 'Act on failure signals before downtime', href: '/fleetvision/technical' },
      { name: 'Safety', desc: 'Intervene on unsafe behavior in real time', href: '/fleetvision/safety' },
      { name: 'Security', desc: 'Respond to threats before breaches escalate', href: '/fleetvision/security' },
      { name: 'MARPOL', desc: 'Address compliance gaps before findings', href: '/fleetvision/marpol' },
      { name: 'Cargo', desc: 'Early access for future deployment', href: '/early-access', badge: 'SOON' },
    ],
  },
  {
    name: 'Pricing',
    href: '/pricing'
  },
  {
    name: 'Insights',
    dropdown: [
      { name: 'Maritime Insights', desc: 'Maritime Industry Insights & Analysis', href: '/insights' },
      { name: 'Blog', desc: 'Perspectives on risk, safety, and performance', href: '/blog' },
      { name: 'White Papers', desc: 'Deep analysis of maritime risk and prevention', href: '/white-papers' },
      { name: 'News & Events', desc: 'Announcements, partnerships, and global events', href: '/news' },
    ],
  },
  {
    name: 'Company',
    dropdown: [
      { name: 'About Us', desc: 'Redefining how maritime risk is controlled', href: '/about' },
      { name: 'Careers', desc: 'Join us in reshaping maritime safety', href: '/careers' },
    ],
  },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const { showNotification } = useNotification();
  const router = useRouter();

  const fetchUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      setUser(data.user);
    } catch (err) {
      console.error('Error fetching session:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
    
    // Listen to custom auth-change event to sync navbar instantly
    const handleAuthChange = () => {
      fetchUser();
    };
    window.addEventListener('auth-change', handleAuthChange);
    return () => {
      window.removeEventListener('auth-change', handleAuthChange);
    };
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) {
        showNotification('Logged out successfully. Goodbye!', 'success');
        setUser(null);
        // Dispatch event so other components know auth status has changed
        window.dispatchEvent(new Event('auth-change'));
        router.push('/');
        router.refresh();
      } else {
        showNotification('Failed to logout. Please try again.', 'error');
      }
    } catch (err) {
      console.error('Logout error:', err);
      showNotification('An unexpected error occurred during logout.', 'error');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-[#060b13]/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="text-[#00e5ff] text-3xl">
            <RiShip2Fill />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">
            marivisai
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            if (item.href) {
              return (
                <Link key={item.name} href={item.href} className="text-slate-300 hover:text-white font-medium text-sm transition-colors">
                  {item.name}
                </Link>
              );
            }
            return (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="nav-link flex items-center gap-1">
                  {item.name}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {activeDropdown === item.name && item.dropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 w-[320px] bg-[#0a111c] border border-white/10 rounded-xl p-4 shadow-2xl"
                    >
                      <div className="grid gap-4">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="group/item block p-2 rounded-lg hover:bg-white/5 transition-colors"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-white group-hover/item:text-[#00e5ff] transition-colors">
                                {subItem.name}
                              </span>
                              {subItem.badge && (
                                <span className="text-[10px] bg-[#00e5ff] text-black px-1.5 py-0.5 rounded font-bold">
                                  {subItem.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400 line-clamp-1">
                              {subItem.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          {loading ? (
            <div className="w-20 h-8 rounded-full bg-white/5 animate-pulse" />
          ) : user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <UserIcon className="w-4 h-4 text-[#00e5ff]" />
                <span className="text-sm font-semibold text-white max-w-[120px] truncate">
                  {user.role === 'admin' ? 'Admin' : user.name}
                </span>
                {user.package && (
                  <span className="text-[9px] bg-[#00e5ff] text-black px-1.5 py-0.2 rounded font-bold uppercase ml-1">
                    {user.packageStatus === 'seized' ? 'SUSPENDED' : user.package}
                  </span>
                )}
              </div>
              
              {user.role === 'admin' && (
                <Link href="/admin/dashboard" className="px-5 py-2 rounded-full border border-[#00e5ff] text-[#00e5ff] text-sm font-semibold hover:bg-[#00e5ff]/10 transition-colors">
                  Dashboard
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="px-5 py-2 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-semibold border border-red-500/20 transition-colors cursor-pointer"
              >
                Log Out
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="px-6 py-2 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-colors">
                Log In
              </Link>
              <Link href="/signup" className="px-6 py-2 rounded-full border border-white text-white font-semibold hover:bg-white/10 transition-colors">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#060b13] border-t border-white/5 overflow-hidden"
          >
            <div className="p-4 space-y-4">
              {navItems.map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="font-semibold text-slate-400 uppercase text-xs tracking-wider">
                    {item.name}
                  </div>
                  <div className="grid grid-cols-1 gap-2 pl-2">
                    {item.href ? (
                      <Link href={item.href} onClick={() => setIsOpen(false)} className="text-white py-1 block">
                        {item.name}
                      </Link>
                    ) : (
                      item.dropdown?.map((subItem) => (
                        <Link key={subItem.name} href={subItem.href} onClick={() => setIsOpen(false)} className="text-white py-1 block">
                          {subItem.name}
                        </Link>
                      ))
                    )}
                  </div>
                </div>
              ))}
              
              <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
                {loading ? (
                  <div className="w-full h-10 rounded-xl bg-white/5 animate-pulse" />
                ) : user ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 text-sm text-slate-300">
                      <span>Logged in as: <strong>{user.name}</strong></span>
                      {user.package && (
                        <span className="text-[9px] bg-[#00e5ff] text-black px-1.5 py-0.5 rounded font-bold uppercase">
                          {user.packageStatus === 'seized' ? 'SUSPENDED' : user.package}
                        </span>
                      )}
                    </div>
                    {user.role === 'admin' && (
                      <Link
                        href="/admin/dashboard"
                        onClick={() => setIsOpen(false)}
                        className="w-full py-3 rounded-xl border border-[#00e5ff] text-[#00e5ff] font-bold text-center block"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        handleLogout();
                      }}
                      className="w-full py-3 rounded-xl bg-red-500/20 text-red-300 border border-red-500/30 font-bold text-center block cursor-pointer"
                    >
                      Log Out
                    </button>
                  </div>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setIsOpen(false)} className="w-full py-3 rounded-xl bg-white text-black font-bold text-center">
                      Log In
                    </Link>
                    <Link href="/signup" onClick={() => setIsOpen(false)} className="w-full py-3 rounded-xl border border-white text-white font-bold text-center">
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

