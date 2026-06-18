"use client";

import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaCreditCard, FaLock, FaCalendar, FaUser, FaCheckCircle } from 'react-icons/fa';
import { useNotification } from '@/components/NotificationContext';

const BG_DARK = "#0D1424";
const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00e5ff";

const planPrices: Record<string, { name: string; price: string }> = {
  basic: { name: 'Basic Tier', price: '$19' },
  standard: { name: 'Standard Tier', price: '$49' },
  premium: { name: 'Premium Tier', price: '$99' },
};

function CheckoutContent() {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'basic';
  const planDetails = planPrices[plan.toLowerCase()] || planPrices.basic;

  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardholderName: '',
  });
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        
        if (!data.user) {
          showNotification('Please log in to proceed with checkout.', 'info');
          router.push(`/login?redirect=/checkout?plan=${plan}`);
          return;
        }

        if (data.user.role === 'admin') {
          showNotification('Administrators cannot purchase packages.', 'error');
          router.push('/pricing');
          return;
        }

        setUser(data.user);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, [plan, router, showNotification]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === 'cardNumber') {
      // Format card number: max 16 digits, auto-space every 4 digits
      const digitsOnly = value.replace(/\D/g, '').slice(0, 16);
      const formatted = digitsOnly.replace(/(\d{4})/g, '$1 ').trim();
      setCardData(prev => ({ ...prev, [name]: formatted }));
    } else if (name === 'expiry') {
      // Format expiry date: MM/YY
      const cleaned = value.replace(/\D/g, '').slice(0, 4);
      let formatted = cleaned;
      if (cleaned.length > 2) {
        formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
      }
      setCardData(prev => ({ ...prev, [name]: formatted }));
    } else if (name === 'cvv') {
      const digits = value.replace(/\D/g, '').slice(0, 3);
      setCardData(prev => ({ ...prev, [name]: digits }));
    } else {
      setCardData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/user/package', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageName: plan.toLowerCase(),
          cardCredentials: cardData
        })
      });

      const data = await res.json();

      if (!res.ok) {
        showNotification(data.error || 'Payment processing failed.', 'error');
      } else {
        showNotification(`Payment successful! You are now subscribed to the ${plan} plan.`, 'success');
        // Dispatch auth change event to refresh package in Header
        window.dispatchEvent(new Event('auth-change'));
        router.push('/');
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      showNotification('An unexpected error occurred. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-12 h-12 rounded-full border-t-2 border-[#00e5ff] animate-spin" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
      {/* Checkout Left: Order Summary & Interactive Card */}
      <div className="lg:col-span-5 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Review Order</h2>
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <div>
                <h3 className="font-bold text-white text-lg">{planDetails.name}</h3>
                <p className="text-xs text-slate-400">Monthly subscription renews automatically</p>
              </div>
              <span className="text-2xl font-extrabold text-[#00e5ff]">{planDetails.price}</span>
            </div>
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-slate-400">Vessel Limits</span>
              <span className="text-white">
                {plan.toLowerCase() === 'basic' ? 'Up to 2 vessels' : plan.toLowerCase() === 'standard' ? 'Up to 10 vessels' : 'Unlimited'}
              </span>
            </div>
            <div className="flex justify-between text-sm font-semibold pt-4 border-t border-white/10 text-white">
              <span>Total Due Now</span>
              <span className="text-xl font-bold text-[#00e5ff]">{planDetails.price}</span>
            </div>
          </div>
        </div>

        {/* Live Interactive Card UI */}
        <div className="relative w-full h-[220px] rounded-3xl p-6 overflow-hidden bg-gradient-to-br from-[#0B2B4A] to-[#125c8a] border border-white/20 shadow-2xl text-white">
          {/* Card Tech Chip */}
          <div className="flex justify-between items-start mb-10">
            <div className="w-12 h-9 rounded-md bg-amber-400/80 backdrop-blur" />
            <div className="text-xl font-bold italic tracking-wide text-white/50">marivisai PAY</div>
          </div>
          
          {/* Card Number */}
          <div className="text-2xl font-mono tracking-widest text-center mb-6">
            {cardData.cardNumber || '•••• •••• •••• ••••'}
          </div>

          {/* Name & Expiry */}
          <div className="flex justify-between items-end">
            <div>
              <div className="text-[10px] text-white/40 uppercase font-semibold">Cardholder Name</div>
              <div className="text-sm font-semibold font-mono tracking-wide max-w-[200px] truncate">
                {cardData.cardholderName.toUpperCase() || 'YOUR NAME'}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-white/40 uppercase font-semibold">Expires</div>
              <div className="text-sm font-semibold font-mono">
                {cardData.expiry || 'MM/YY'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Right: Card Form */}
      <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl backdrop-blur-md">
        <h2 className="text-2xl font-bold text-white mb-2">Secure Checkout</h2>
        <p className="text-sm text-slate-400 mb-8 flex items-center gap-2">
          <FaLock className="text-[#00e5ff]" /> Your transaction is secured with mock encryption.
        </p>

        <form onSubmit={handlePayment} className="space-y-6">
          {/* Cardholder Name */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1">Cardholder Name</label>
            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                name="cardholderName"
                value={cardData.cardholderName}
                onChange={handleInputChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00e5ff] outline-none transition-all placeholder:text-gray-600"
                placeholder="JOHN DOE"
              />
            </div>
          </div>

          {/* Card Number */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1">Card Number</label>
            <div className="relative">
              <FaCreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                name="cardNumber"
                value={cardData.cardNumber}
                onChange={handleInputChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00e5ff] outline-none transition-all placeholder:text-gray-600 font-mono"
                placeholder="4111 2222 3333 4444"
              />
            </div>
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Expiration Date</label>
              <div className="relative">
                <FaCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  name="expiry"
                  value={cardData.expiry}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00e5ff] outline-none transition-all placeholder:text-gray-600 font-mono"
                  placeholder="MM/YY"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">CVV / CVC</label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="password"
                  name="cvv"
                  value={cardData.cvv}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00e5ff] outline-none transition-all placeholder:text-gray-600 font-mono"
                  placeholder="•••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-5 mt-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-[#0B2B4A]"
            style={{ backgroundColor: ACCENT_COLOR }}
          >
            {submitting ? 'Processing mock payment...' : `Authorize & Purchase (${planDetails.price})`}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen py-24 relative overflow-hidden bg-[#0D1424]">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] rounded-full blur-[150px] bg-[#00e5ff]/5" />
        <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] rounded-full blur-[150px] bg-[#0B2B4A]/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <Suspense fallback={
          <div className="flex justify-center items-center h-[60vh]">
            <div className="w-12 h-12 rounded-full border-t-2 border-[#00e5ff] animate-spin" />
          </div>
        }>
          <CheckoutContent />
        </Suspense>
      </div>
    </div>
  );
}
