'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

// Define error type for API errors
interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
  message?: string;
}

export default function Home() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const loadingToast = toast.loading('Logging in...');

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/login`, {
        email,
        password
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.data.token) {
        // Store the token
        localStorage.setItem('token', response.data.token);
        
        // Show success toast
        toast.success('Login successful!', { id: loadingToast });
        
        // Redirect to dashboard or home page
        router.push('/admin/dashboard');
      }
    } catch (err: unknown) {
      const error = err as ApiError;
      const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMessage);
      toast.error(errorMessage, { id: loadingToast });
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F9FAFB] flex items-center justify-center p-6">
      <div className="w-full max-w-[1000px] bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.05)] overflow-hidden flex">
        {/* Login Form Side */}
        <div className="w-1/2 p-12">
          {/* Logo */}
          <div className="mb-16">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#8B5CF6]"></div>
              <span className="text-xl font-normal text-[#8B5CF6]">JIT CDC</span>
            </div>
          </div>

          {/* Welcome Text */}
          <div className="mb-10">
            <h1 className="text-[32px] font-bold text-[#111827] leading-tight mb-1">
              Hello,
            </h1>
            <h2 className="text-[32px] font-bold text-[#111827] leading-tight mb-3">
              Welcome Back
            </h2>
            <p className="text-[#6B7280] text-base">
              Hey, welcome back to your special place
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-500 text-sm">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="stanley@gmail.com"
                className="w-full h-12 px-4 rounded-lg border border-[#E5E7EB] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-colors"
                required
                disabled={loading}
              />
            </div>

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="w-full h-12 px-4 rounded-lg border border-[#E5E7EB] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-colors"
                required
                disabled={loading}
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[#E5E7EB] text-[#8B5CF6] focus:ring-[#8B5CF6] cursor-pointer"
                  disabled={loading}
                />
                <span className="text-sm text-[#4B5563]">Remember me</span>
              </label>

              <a href="#" className="text-sm text-[#8B5CF6] hover:text-[#7C3AED] transition-colors">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#8B5CF6] text-white rounded-lg font-medium hover:bg-[#7C3AED] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : 'Sign In'}
            </button>

            <div className="text-center text-sm">
              <span className="text-[#4B5563]">Don&apos;t have an account? </span>
              <a href="#" className="text-[#8B5CF6] hover:text-[#7C3AED] transition-colors">
                Sign Up
              </a>
            </div>
          </form>
        </div>

        {/* Illustration Side */}
        <div className="w-1/2 bg-[#8B5CF6] relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-8 right-8 w-16 h-8 bg-white/20 rounded-full"></div>
          <div className="absolute top-20 right-12 w-10 h-10 bg-white/20 rounded-full"></div>
          <div className="absolute bottom-12 left-8 w-12 h-12 bg-white/20 rounded-full"></div>

          {/* Main Device */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              {/* Phone */}
              <div className="w-[280px] h-[500px] bg-[#9333EA] rounded-[2rem] rotate-[-12deg] shadow-xl">
                <div className="absolute inset-2 bg-white/10 rounded-[1.8rem]">
                  {/* Fingerprint Circle */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Check Icon */}
              <div className="absolute -left-6 top-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-[#8B5CF6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              {/* Lock Icon */}
              <div className="absolute -right-6 bottom-32 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-[#8B5CF6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
