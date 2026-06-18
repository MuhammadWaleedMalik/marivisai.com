"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaArrowRight, FaEnvelope, FaLock, FaUser, FaBriefcase, FaCalendarAlt, FaAlignLeft } from "react-icons/fa";
import { RiShip2Fill } from "react-icons/ri";
import { useNotification } from "@/components/NotificationContext";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_DARK = "#0D1424";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    fullName: "",
    description: "",
    experience: "",
    age: "",
  });
  const [loading, setLoading] = useState(false);
  const { showNotification } = useNotification();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        showNotification(data.error || "Failed to create account", "error");
      } else {
        showNotification("Account created successfully! Please log in.", "success");
        // Trigger auth-change event
        window.dispatchEvent(new Event("auth-change"));
        router.push("/login");
      }
    } catch (err) {
      console.error(err);
      showNotification("An unexpected error occurred. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-6" style={{ backgroundColor: BG_DARK }}>
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ backgroundColor: ACCENT_COLOR + "15" }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ backgroundColor: PRIMARY_COLOR + "30" }}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-2xl bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 p-8 md:p-12 shadow-2xl"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="text-[#00B4D8] text-4xl group-hover:scale-110 transition-transform">
              <RiShip2Fill />
            </div>
            <span className="text-3xl font-bold tracking-tight text-white">marivisai</span>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Powering your fleet</h1>
          <p className="text-gray-400">Join the world's leading maritime operators using AI-powered intelligence.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Username */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Username (Name)</label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                  placeholder="johndoe" 
                />
              </div>
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Full Name</label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                  placeholder="John Doe" 
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Email Address</label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                  placeholder="john@company.com" 
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Password</label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                  placeholder="••••••••" 
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Experience */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Experience (e.g. 5 Years)</label>
              <div className="relative">
                <FaBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                  placeholder="e.g. 5 years in maritime logistics" 
                />
              </div>
            </div>

            {/* Age */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Age</label>
              <div className="relative">
                <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="number" 
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  min="1"
                  max="120"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                  placeholder="30" 
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1">Professional Description</label>
            <div className="relative">
              <FaAlignLeft className="absolute left-4 top-4 text-gray-500" />
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600 resize-none" 
                placeholder="Briefly describe your role, focus, or vessel management focus..."
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" 
            style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}
          >
            {loading ? "Creating Account..." : "Create Account"} <FaArrowRight />
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400">
            Already have an account? <Link href="/login" className="text-[#00B4D8] font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

