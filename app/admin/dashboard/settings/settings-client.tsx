'use client';

import { useState } from 'react';
import {
  UserIcon,
  BellIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  SwatchIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

const settingsSections = [
  { id: 'profile', name: 'Profile Settings', icon: UserIcon },
  { id: 'notifications', name: 'Notifications', icon: BellIcon },
  { id: 'security', name: 'Security', icon: ShieldCheckIcon },
  { id: 'language', name: 'Language & Region', icon: GlobeAltIcon },
  { id: 'appearance', name: 'Appearance', icon: SwatchIcon },
  { id: 'privacy', name: 'Privacy Policy', icon: DocumentTextIcon },
];

export default function SettingsClient() {
  const [activeSection, setActiveSection] = useState('profile');
  const [theme, setTheme] = useState('Dark');
  const [accentColor, setAccentColor] = useState('purple');

  // Function to handle theme change
  const handleThemeChange = (selectedTheme: string) => {
    setTheme(selectedTheme);
    // In a real app, you'd apply the theme to the document here
    console.log(`Theme changed to: ${selectedTheme}`);
  };

  // Function to handle accent color change
  const handleColorChange = (selectedColor: string) => {
    setAccentColor(selectedColor);
    // In a real app, you'd apply the color to the document here
    console.log(`Accent color changed to: ${selectedColor}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-medium text-white">Settings</h1>
        <p className="text-sm text-gray-400">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Settings Navigation */}
        <div className="col-span-3">
          <div className="bg-gray-900/50 rounded-xl p-4">
            <nav className="space-y-1">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    activeSection === section.id
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  <section.icon className="w-5 h-5" />
                  {section.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="col-span-9">
          <div className="bg-gray-900/50 rounded-xl p-6">
            {activeSection === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-medium text-white mb-4">Profile Settings</h2>
                  <div className="flex items-center gap-6 mb-6">
                    <div className="relative">
                      <img
                        src="https://ui-avatars.com/api/?name=Admin+User&background=818cf8&color=fff"
                        alt="Profile"
                        className="w-24 h-24 rounded-xl"
                      />
                      <button className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-lg">
                        <UserIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-white font-medium">Upload new photo</h3>
                      <p className="text-sm text-gray-400">Must be JPEG or PNG and cannot exceed 2MB</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                      <input
                        type="text"
                        defaultValue="Admin User"
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                      <input
                        type="email"
                        defaultValue="admin@company.com"
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Role</label>
                      <input
                        type="text"
                        defaultValue="Administrator"
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Department</label>
                      <select className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600">
                        <option>Management</option>
                        <option>Engineering</option>
                        <option>Design</option>
                        <option>Marketing</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-medium mb-4">Contact Information</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Location</label>
                      <input
                        type="text"
                        placeholder="City, Country"
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button className="px-4 py-2 text-sm text-gray-400 hover:text-white">
                    Cancel
                  </button>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div>
                <h2 className="text-lg font-medium text-white mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    'Email notifications for new messages',
                    'Email notifications for task assignments',
                    'Desktop notifications',
                    'Push notifications on mobile',
                    'Weekly digest email',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-gray-800">
                      <span className="text-gray-300">{item}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-purple-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'security' && (
              <div>
                <h2 className="text-lg font-medium text-white mb-6">Security Settings</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-medium mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Current Password</label>
                        <input
                          type="password"
                          className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">New Password</label>
                        <input
                          type="password"
                          className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Confirm New Password</label>
                        <input
                          type="password"
                          className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-white font-medium mb-4">Two-Factor Authentication</h3>
                    <div className="flex items-center justify-between py-3 border-b border-gray-800">
                      <div>
                        <p className="text-gray-300">Enable 2FA</p>
                        <p className="text-sm text-gray-400">Add an extra layer of security to your account</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-purple-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'language' && (
              <div>
                <h2 className="text-lg font-medium text-white mb-6">Language & Regional Settings</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Language</label>
                    <select className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Time Zone</label>
                    <select className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600">
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC+0 (London)</option>
                      <option>UTC+1 (Paris)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'appearance' && (
              // <div>
              //   <h2 className="text-lg font-medium text-white mb-6">Appearance Settings</h2>
              //   <div className="space-y-6">
              //     <div>
              //       <label className="block text-sm text-gray-400 mb-4">Theme</label>
              //       <div className="grid grid-cols-3 gap-4">
              //         {['Dark', 'Light', 'System'].map((themeOption) => (
              //           <button
              //             key={themeOption}
              //             onClick={() => handleThemeChange(themeOption)}
              //             className={`flex items-center justify-center px-4 py-3 rounded-lg ${
              //               theme === themeOption 
              //                 ? 'bg-purple-600 text-white' 
              //                 : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              //             }`}
              //           >
              //             {themeOption}
              //           </button>
              //         ))}
              //       </div>
              //     </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-4">Accent Color</label>
                    <div className="grid grid-cols-6 gap-4">
                      {[
                        { name: 'purple', class: 'bg-purple-600' },
                        { name: 'blue', class: 'bg-blue-600' },
                        { name: 'green', class: 'bg-green-600' },
                        { name: 'red', class: 'bg-red-600' },
                        { name: 'orange', class: 'bg-orange-600' },
                        { name: 'pink', class: 'bg-pink-600' }
                      ].map((color) => (
                        <button
                          key={color.name}
                          onClick={() => handleColorChange(color.name)}
                          className={`w-10 h-10 rounded-full ${color.class} ${
                            accentColor === color.name ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-900' : ''
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                // </div>
              //  </div> 
            )}

            {activeSection === 'privacy' && (
              <div>
                <h2 className="text-lg font-medium text-white mb-6">Privacy Settings</h2>
                <div className="space-y-4">
                  {[
                    'Show my online status',
                    'Show my last seen',
                    'Allow others to find me by email',
                    'Allow others to find me by phone number',
                    'Show my profile photo to everyone',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-gray-800">
                      <span className="text-gray-300">{item}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-purple-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}