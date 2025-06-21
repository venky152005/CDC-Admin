'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { 
  HomeIcon,
  UsersIcon,
  ChatBubbleLeftIcon,
  DocumentChartBarIcon,
  BanknotesIcon,
  CreditCardIcon,
  Cog6ToothIcon,
  UserGroupIcon,
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';

const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: HomeIcon, path: '/admin/dashboard' },
  { id: 'registration', name: 'Registration', icon: DocumentChartBarIcon, path: '/admin/dashboard/registration' },
  { id: 'activity', name: 'Activity', icon: ChatBubbleLeftIcon, path: '/admin/dashboard/activity' },
  { id: 'message', name: 'Message', icon: ChatBubbleLeftIcon, path: '/admin/dashboard/message' },
  { id: 'teams', name: 'Staffs', icon: UsersIcon, path: '/admin/dashboard/staffs' },
  { id: 'students', name: 'Student', icon: UsersIcon, path: '/admin/dashboard/students' },
];

const paymentItems = [
  { id: 'payroll', name: 'Payroll', icon: BanknotesIcon, path: '/admin/dashboard/payroll' },
  { id: 'billing', name: 'Billing', icon: CreditCardIcon, path: '/admin/dashboard/billing' },
  { id: 'contact', name: 'Contact', icon: CreditCardIcon, path: '/admin/dashboard/contact' },
];

const settingsItems = [
  { id: 'settings', name: 'Settings', icon: Cog6ToothIcon, path: '/admin/dashboard/settings' },
  { id: 'user-management', name: 'User Management', icon: UserGroupIcon, path: '/admin/dashboard/user-management' },
  { id: 'help', name: 'Help & Support', icon: QuestionMarkCircleIcon, path: '/admin/dashboard/help' },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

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
        {renderMenuSection(paymentItems, 'PAYMENTS')}
        
        {/* Settings */}
        {renderMenuSection(settingsItems)}

        {/* User Profile */}
        <div className="mt-auto pt-4 border-t border-gray-800/50">
          <div className="flex items-center gap-3 px-4">
            <div className="relative w-8 h-8">
              <Image
                src="https://ui-avatars.com/api/?name=Austin+Martin&background=818cf8&color=fff"
                alt="User"
                fill
                sizes="32px"
                className="rounded-lg object-cover"
                unoptimized
              />
            </div>
            <div>
              <p className="text-[13px] font-medium text-white">Austin Martin</p>
              <p className="text-[11px] text-gray-500">HR Manager</p>
            </div>
          </div>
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