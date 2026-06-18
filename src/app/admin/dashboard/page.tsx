"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaUserShield, FaUsers, FaCogs, FaTrash, FaBan, FaCheck, FaBuilding, FaEnvelope } from 'react-icons/fa';
import { useNotification } from '@/components/NotificationContext';

const BG_DARK = "#0D1424";
const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00e5ff";

interface User {
  id: string;
  name: string;
  email: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  package: 'basic' | 'standard' | 'premium' | null;
  packageStatus: 'active' | 'seized' | null;
  cardCredentials?: {
    cardNumber: string;
    expiry: string;
    cardholderName: string;
  } | null;
  createdAt: string;
}

interface ContactInfo {
  supportEmail: string;
  bostonAddress: string;
  singaporeAddress: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'users' | 'settings'>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    supportEmail: '',
    bostonAddress: '',
    singaporeAddress: ''
  });
  
  const [loading, setLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(false);
  const [settingsLoading, setSettingsLoading] = useState(false);
  
  const { showNotification } = useNotification();
  const router = useRouter();

  // 1. Verify Admin Session on mount
  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        
        if (!data.user || data.user.role !== 'admin') {
          showNotification('Access denied. Administrator session required.', 'error');
          router.push('/login');
          return;
        }
        
        // Load initial data
        await fetchUsers();
        await fetchContact();
        setLoading(false);
      } catch (err) {
        console.error(err);
        showNotification('Authorization error occurred.', 'error');
        router.push('/login');
      }
    };
    verifyAdmin();
  }, [router, showNotification]);

  const fetchUsers = async () => {
    try {
      setUsersLoading(true);
      const res = await fetch('/api/admin/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
      }
    } catch (err) {
      console.error(err);
      showNotification('Failed to fetch user list.', 'error');
    } finally {
      setUsersLoading(false);
    }
  };

  const fetchContact = async () => {
    try {
      const res = await fetch('/api/admin/contact');
      if (res.ok) {
        const data = await res.json();
        setContactInfo(data.contactInfo);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Actions
  const handleDeleteUser = async (userId: string, username: string) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"? This cannot be undone.`)) {
      return;
    }
    
    try {
      const res = await fetch(`/api/admin/users?userId=${userId}`, {
        method: 'DELETE'
      });
      
      if (res.ok) {
        showNotification(`User "${username}" has been deleted.`, 'success');
        fetchUsers();
      } else {
        const data = await res.json();
        showNotification(data.error || 'Failed to delete user.', 'error');
      }
    } catch (err) {
      console.error(err);
      showNotification('An error occurred while deleting user.', 'error');
    }
  };

  const handleToggleSeizePackage = async (userId: string, currentStatus: string | null) => {
    const isSeized = currentStatus === 'seized';
    const action = isSeized ? 'activate' : 'seize';
    const actionText = isSeized ? 're-activate' : 'seize/suspend';

    if (!window.confirm(`Are you sure you want to ${actionText} this user's subscription package?`)) {
      return;
    }

    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action })
      });

      if (res.ok) {
        showNotification(`User subscription package successfully ${isSeized ? 're-activated' : 'suspended'}.`, 'success');
        fetchUsers();
      } else {
        const data = await res.json();
        showNotification(data.error || 'Failed to update package status.', 'error');
      }
    } catch (err) {
      console.error(err);
      showNotification('An error occurred while modifying package status.', 'error');
    }
  };

  const handleUpdateContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsLoading(true);

    try {
      const res = await fetch('/api/admin/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactInfo)
      });

      const data = await res.json();

      if (res.ok) {
        showNotification('Website contact settings updated successfully.', 'success');
        // Reload settings
        fetchContact();
      } else {
        showNotification(data.error || 'Failed to update contact settings.', 'error');
      }
    } catch (err) {
      console.error(err);
      showNotification('An unexpected error occurred.', 'error');
    } finally {
      setSettingsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0D1424]">
        <div className="w-12 h-12 rounded-full border-t-2 border-[#00e5ff] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 bg-[#0D1424] text-white">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="flex items-center gap-3 mb-10 pb-6 border-b border-white/5">
          <FaUserShield className="text-[#00e5ff] text-4xl" />
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Admin Control Center</h1>
            <p className="text-sm text-slate-400">Manage marivisai portal users, packages, and site configurations.</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all border cursor-pointer ${
              activeTab === 'users'
                ? 'bg-[#00e5ff] text-[#060b13] border-[#00e5ff]'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            <FaUsers /> User Directory
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all border cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[#00e5ff] text-[#060b13] border-[#00e5ff]'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            <FaCogs /> Website Settings
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-300">Registered Platform Users</h2>
              <button
                onClick={fetchUsers}
                disabled={usersLoading}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-semibold"
              >
                {usersLoading ? 'Reloading...' : 'Refresh List'}
              </button>
            </div>

            {users.length === 0 ? (
              <div className="p-16 rounded-[2rem] bg-white/5 border border-white/10 text-center text-slate-400">
                No users have signed up yet.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-[2rem] border border-white/10 bg-[#0a111c]/45 backdrop-blur-md">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400 bg-white/5">
                      <th className="p-5">User Details</th>
                      <th className="p-5">Professional Profile</th>
                      <th className="p-5">Subscription Plan</th>
                      <th className="p-5">Mock Payment Info</th>
                      <th className="p-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        {/* Column 1: Details */}
                        <td className="p-5 max-w-[240px]">
                          <div className="font-bold text-white mb-0.5 text-base">{user.fullName}</div>
                          <div className="text-xs text-slate-400 font-mono mb-1">@{user.name}</div>
                          <div className="text-xs text-[#00e5ff] break-all">{user.email}</div>
                          <div className="text-[10px] text-slate-500 mt-2">Joined: {new Date(user.createdAt).toLocaleDateString()}</div>
                        </td>

                        {/* Column 2: Experience */}
                        <td className="p-5 text-sm max-w-[280px]">
                          <div className="font-semibold text-slate-300 mb-1">Age {user.age} • {user.experience}</div>
                          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                            {user.description}
                          </p>
                        </td>

                        {/* Column 3: Package */}
                        <td className="p-5">
                          {user.package ? (
                            <div className="space-y-1.5">
                              <span className="inline-block text-xs bg-[#00e5ff] text-black px-2 py-0.5 rounded font-extrabold uppercase">
                                {user.package}
                              </span>
                              <div>
                                <span className={`inline-block text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                                  user.packageStatus === 'seized' 
                                    ? 'bg-red-500/20 text-red-400 border border-red-500/20' 
                                    : 'bg-green-500/20 text-green-400 border border-green-500/20'
                                }`}>
                                  {user.packageStatus === 'seized' ? 'SUSPENDED (SEIZED)' : 'ACTIVE'}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-500 font-semibold italic">No Active Plan</span>
                          )}
                        </td>

                        {/* Column 4: Card details */}
                        <td className="p-5 text-xs font-mono">
                          {user.cardCredentials ? (
                            <div className="space-y-1 text-slate-300 bg-white/5 border border-white/5 rounded-xl p-3">
                              <div className="text-[10px] text-slate-500 uppercase font-bold">Mock Credit Card</div>
                              <div>{user.cardCredentials.cardNumber}</div>
                              <div>Exp: {user.cardCredentials.expiry}</div>
                              <div className="text-slate-400 truncate max-w-[150px]">{user.cardCredentials.cardholderName.toUpperCase()}</div>
                            </div>
                          ) : (
                            <span className="text-slate-500 italic">No Card Credentials</span>
                          )}
                        </td>

                        {/* Column 5: Action buttons */}
                        <td className="p-5 text-right">
                          <div className="flex flex-col sm:flex-row gap-2 justify-end">
                            {user.package && (
                              <button
                                onClick={() => handleToggleSeizePackage(user.id, user.packageStatus)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                                  user.packageStatus === 'seized'
                                    ? 'bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20'
                                    : 'bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 border border-yellow-500/20'
                                }`}
                              >
                                {user.packageStatus === 'seized' ? (
                                  <>
                                    <FaCheck className="w-3 h-3" /> Release
                                  </>
                                ) : (
                                  <>
                                    <FaBan className="w-3 h-3" /> Seize Plan
                                  </>
                                )}
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteUser(user.id, user.name)}
                              className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all"
                            >
                              <FaTrash className="w-3 h-3" /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl bg-[#0a111c]/60 border border-white/10 rounded-[2rem] p-8 md:p-10 shadow-2xl backdrop-blur-sm">
            <h2 className="text-xl font-bold text-slate-300 mb-6 flex items-center gap-2">
              <FaBuilding className="text-[#00e5ff]" /> Update Website Contact Information
            </h2>
            
            <form onSubmit={handleUpdateContact} className="space-y-6">
              {/* Support Email */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 ml-1">Support Email Address</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="email"
                    value={contactInfo.supportEmail}
                    onChange={(e) => setContactInfo(prev => ({ ...prev, supportEmail: e.target.value }))}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00e5ff] outline-none transition-all placeholder:text-gray-600"
                    placeholder="support@marivisai.com"
                  />
                </div>
              </div>

              {/* Boston Address */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 ml-1">Boston Support Headquarters Address</label>
                <textarea
                  value={contactInfo.bostonAddress}
                  onChange={(e) => setContactInfo(prev => ({ ...prev, bostonAddress: e.target.value }))}
                  required
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-[#00e5ff] outline-none transition-all placeholder:text-gray-600 resize-none font-mono text-sm"
                  placeholder="Street details..."
                />
              </div>

              {/* Singapore Address */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 ml-1">Singapore Asia-Pacific Headquarters Address</label>
                <textarea
                  value={contactInfo.singaporeAddress}
                  onChange={(e) => setContactInfo(prev => ({ ...prev, singaporeAddress: e.target.value }))}
                  required
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-[#00e5ff] outline-none transition-all placeholder:text-gray-600 resize-none font-mono text-sm"
                  placeholder="Street details..."
                />
              </div>

              <button
                type="submit"
                disabled={settingsLoading}
                className="w-full py-5 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 text-[#0B2B4A]"
                style={{ backgroundColor: ACCENT_COLOR }}
              >
                {settingsLoading ? 'Saving changes...' : 'Save Settings'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
