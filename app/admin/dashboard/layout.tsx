'use client';

import React, { ReactNode, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { 
  HomeIcon,
  UsersIcon,
  ChatBubbleLeftIcon,
  DocumentChartBarIcon,
  Cog6ToothIcon,
  UserGroupIcon,
  QuestionMarkCircleIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';

const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: HomeIcon, path: '/admin/dashboard' },
  { id: 'registration', name: 'Registration', icon: DocumentChartBarIcon, path: '/admin/dashboard/registration' },
  { id: 'activity', name: 'Activity', icon: ChatBubbleLeftIcon, path: '/admin/dashboard/activity' },
  { id: 'message', name: 'Message', icon: ChatBubbleLeftIcon, path: '/admin/dashboard/message' },
  { id: 'teams', name: 'Staffs', icon: UsersIcon, path: '/admin/dashboard/staffs' },
  { id: 'students', name: 'Student', icon: UsersIcon, path: '/admin/dashboard/students' },
];

// const paymentItems = [
//   { id: 'payroll', name: 'Payroll', icon: BanknotesIcon, path: '/admin/dashboard/payroll' },
//   { id: 'billing', name: 'Billing', icon: CreditCardIcon, path: '/admin/dashboard/billing' },
//   { id: 'contact', name: 'Contact', icon: CreditCardIcon, path: '/admin/dashboard/contact' },
// ];

const settingsItems = [
  { id: 'settings', name: 'Settings', icon: Cog6ToothIcon, path: '/admin/dashboard/settings' },
  { id: 'user-management', name: 'User Management', icon: UserGroupIcon, path: '/admin/dashboard/user-management' },
  { id: 'email-template', name: 'Email Templates', icon: EnvelopeIcon, path: '/admin/dashboard/emailtemplate' },
  { id: 'help', name: 'Help & Support', icon: QuestionMarkCircleIcon, path: '/admin/dashboard/help' },
];

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  avatar?: string;
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/verify`, {
      withCredentials: true,
    });

   if (res.data.loggedIn) {
      console.log("User is logged in:");
    }

    } catch (error) {
      console.error('Error verifying user:', error);
      toast.error('Error verifying user');
       window.location.href = '/';
        return; 
    }


    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/getprofile`, {
        headers: {
          contentType: 'application/json',
        },
        withCredentials: true, 
      });

      console.log('API Response:', response.data);
      
      // Check if response has data and set profile directly from response.data
      if (response.data) {
        const profileData = {
          firstName: response.data.firstName || '',
          lastName: response.data.lastName || '',
          email: response.data.email || '',
          role: 'Administrator' // Since role isn't in the response, setting a default
        };
        
        console.log('Setting profile to:', profileData);
        setProfile(profileData);
        setLoading(false); // Explicitly set loading to false here as well
      } else {
        toast.error('Failed to load profile');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Error loading profile data');
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = () => {
    fetchProfile();
    toast.success('Refreshing profile data');
    setShowProfileMenu(false);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showProfileMenu && !(event.target as Element).closest('.profile-menu-container')) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showProfileMenu]);

  const handleLogout = () => {
    try {
      toast.success('Logged out successfully');
      window.location.href = '/';
    } catch {
      // Empty catch block with no parameter to avoid unused variable warning
      toast.error('Failed to logout');
    }
  };

  const renderMenuSection = (items: typeof menuItems, title?: string) => (
    <div className="mb-8">
      {title && <p className="text-gray-500 text-xs uppercase px-4 mb-4">{title}</p>}
      <nav className="space-y-1">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.path}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-[13px] transition-colors ${
              pathname === item.path
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:bg-gray-800'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </a>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0F1117] flex">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1f2937',
            color: '#fff',
            border: '1px solid #374151',
          },
          success: {
            style: {
              background: '#059669',
              color: '#fff',
            },
          },
          error: {
            style: {
              background: '#dc2626',
              color: '#fff',
            },
          },
        }}
      />
      {/* Sidebar */}
      <aside className="w-[240px] bg-[#0F1117] border-r border-gray-800/50 py-5 px-4 flex flex-col">
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 mb-8">
          <div className="text-purple-500 text-xl">✕</div>
          <span className="text-[15px] font-medium text-white">JIT CDC</span>
        </div>

        {/* Main Menu */}
        {renderMenuSection(menuItems, 'MAIN MENU')}
        
        {/* Payments */}
        {/* {renderMenuSection(paymentItems, 'PAYMENTS')} */}
        
        {/* Settings */}
        {renderMenuSection(settingsItems, 'SETTINGS')}

        {/* User Profile */}
        <div className="mt-auto pt-4 border-t border-gray-800/50 profile-menu-container">
          <div className="flex flex-col px-4">
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
            <div className="relative w-8 h-8">
              <Image
                  src={profile?.avatar || `https://ui-avatars.com/api/?name=${profile?.firstName || 'User'}+${profile?.lastName || 'Profile'}&background=818cf8&color=fff`}
                alt="User"
                fill
                sizes="32px"
                className="rounded-lg object-cover"
                unoptimized
              />
            </div>
            <div>
                {loading ? (
                <div className="space-y-1">
                  <div className="h-3 w-20 bg-gray-800 animate-pulse rounded"></div>
                  <div className="h-2 w-16 bg-gray-800 animate-pulse rounded"></div>
                </div>
              ) : profile ? (
                <div key={`profile-${profile.firstName}-${Date.now()}`}>
                  <p className="text-[13px] font-medium text-white">{`${profile.firstName} ${profile.lastName}`}</p>
                  <p className="text-[11px] text-gray-500">{profile.role}</p>
                </div>
              ) : (
                <div key="no-profile">
                  <p className="text-[13px] font-medium text-white">Guest User</p>
                  <p className="text-[11px] text-gray-500">Not logged in</p>
                </div>
              )}
              </div>
            </div>
            <button 
              onClick={refreshProfile}
              className="mt-2 text-xs text-gray-400 hover:text-gray-300 self-end"
            >
              Refresh
            </button>
          </div>
          
          {/* Profile Dropdown Menu */}
          {showProfileMenu && (
            <div className="absolute bottom-16 left-4 w-[220px] bg-gray-900 border border-gray-800 rounded-lg shadow-lg py-1 z-10">
              <div className="px-4 py-2 border-b border-gray-800">
                <p className="text-sm font-medium text-white">{profile ? `${profile.firstName} ${profile.lastName}` : 'User'}</p>
                <p className="text-xs text-gray-500">{profile?.email || 'Loading...'}</p>
              </div>
              <div className="py-1">
                <a href="/admin/dashboard/profile" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800">
                  View Profile
                </a>
                <button 
                  onClick={refreshProfile}
                  className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
                >
                  Refresh Profile
                </button>
                <a href="/admin/dashboard/settings" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800">
                  Settings
                </a>
              </div>
              <div className="border-t border-gray-800 py-1">
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-800"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 bg-[#0F1117]">
        {/* Header */}
        <header className="px-6 py-3 border-b border-gray-800/50">
          <div className="flex items-center justify-between">
            <div className="relative">
              <input
                type="text"
                placeholder="Search something..."
                className="w-[280px] bg-gray-900/80 text-gray-300 rounded-md pl-8 pr-4 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-gray-700"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded">
                Search
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-300">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-300">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
} 