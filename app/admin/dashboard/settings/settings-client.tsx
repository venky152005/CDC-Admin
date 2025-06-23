'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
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

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  department?: string;
  phone?: string;
  location?: string;
  avatar?: string;
}

export default function SettingsClient() {
  const [activeSection, setActiveSection] = useState('profile');
  const [accentColor, setAccentColor] = useState('purple');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    department: '',
    phone: '',
    location: '',
  });

  // Function to fetch profile data
  const fetchProfile = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found');
        return;
      }

      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/getprofile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data) {
        // Split the name into first and last name if needed
        const fullName = response.data.firstName && response.data.lastName 
          ? { firstName: response.data.firstName, lastName: response.data.lastName }
          : { firstName: 'Admin', lastName: 'User' };

        setProfileData({
          ...fullName,
          email: response.data.email || '',
          role: response.data.role || 'Administrator',
          department: response.data.department || '',
          phone: response.data.phone || '',
          location: response.data.location || '',
          avatar: response.data.avatar || '',
        });

        console.log('Profile loaded:', response.data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  // Function to update profile
  const updateProfile = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found');
        return;
      }

      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/updateprofile`,
        profileData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success('Profile updated successfully');
      } else {
        toast.error(response.data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  // Function to handle password input changes
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing again
    if (passwordError) {
      setPasswordError('');
    }
  };

  // Function to update password
  const updatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate passwords
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("New passwords don't match");
      return;
    }
    
    if (passwordData.newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters long");
      return;
    }
    
    setChangingPassword(true);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found');
        return;
      }

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/updateprofile`,
        {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success('Password changed successfully');
        // Reset form
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      } else {
        setPasswordError(response.data.message || 'Failed to change password');
        toast.error(response.data.message || 'Failed to change password');
      }
    } catch (error: unknown) {
      console.error('Error changing password:', error);
      const errorMessage = axios.isAxiosError(error) && error.response?.data?.message 
        ? error.response.data.message 
        : 'Current password is incorrect';
      setPasswordError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setChangingPassword(false);
    }
  };

  // Function to toggle 2FA
  const toggle2FA = async (enabled: boolean) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found');
        return;
      }

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/toggle2fa`,
        { enabled },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success(`Two-factor authentication ${enabled ? 'enabled' : 'disabled'}`);
      } else {
        toast.error(response.data.message || 'Failed to update 2FA settings');
      }
    } catch (error) {
      console.error('Error toggling 2FA:', error);
      toast.error('Failed to update 2FA settings');
    }
  };

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Load profile data on component mount
  useEffect(() => {
    fetchProfile();
  }, []);

  // Function to handle accent color change
  const handleColorChange = (selectedColor: string) => {
    setAccentColor(selectedColor);
    // In a real app, you'd apply the color to the document here
    console.log(`Accent color changed to: ${selectedColor}`);
  };

  // Function to handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile();
  };

  return (
    <div className="space-y-6">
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
                {loading ? (
                  <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                <div>
                  <h2 className="text-lg font-medium text-white mb-4">Profile Settings</h2>
                  <div className="flex items-center gap-6 mb-6">
                    <div className="relative">
                      <Image
                            src={profileData.avatar || `https://ui-avatars.com/api/?name=${profileData.firstName}+${profileData.lastName}&background=818cf8&color=fff`}
                        alt="Profile"
                        width={96}
                        height={96}
                        className="rounded-xl"
                            unoptimized
                      />
                          <button 
                            type="button"
                            className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-lg"
                          >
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
                          <label className="block text-sm text-gray-400 mb-2">First Name</label>
                          <input
                            type="text"
                            name="firstName"
                            value={profileData.firstName}
                            onChange={handleInputChange}
                            className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-400 mb-2">Last Name</label>
                      <input
                        type="text"
                            name="lastName"
                            value={profileData.lastName}
                            onChange={handleInputChange}
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                      <input
                        type="email"
                            name="email"
                            value={profileData.email}
                            onChange={handleInputChange}
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Role</label>
                      <input
                        type="text"
                            name="role"
                            value={profileData.role}
                            onChange={handleInputChange}
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                            readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Department</label>
                          <select 
                            name="department"
                            value={profileData.department}
                            onChange={handleInputChange}
                            className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                          >
                            <option value="">Select Department</option>
                            <option value="Management">Management</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Design">Design</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Computer Science and Engineering">Computer Science and Engineering</option>
                            <option value="Information Technology">Information Technology</option>
                            <option value="Computer Science and Business System">Computer Science and Business System</option>
                            <option value="Artificial Intelligence and Data Science">Artificial Intelligence and Data Science</option>
                      </select>
                    </div>
                  </div>
                </div>

                    <div className="mt-6">
                  <h3 className="text-white font-medium mb-4">Contact Information</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                      <input
                        type="tel"
                            name="phone"
                            value={profileData.phone || ''}
                            onChange={handleInputChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Location</label>
                      <input
                        type="text"
                            name="location"
                            value={profileData.location || ''}
                            onChange={handleInputChange}
                        placeholder="City, Country"
                        className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                    </div>
                  </div>
                </div>

                    <div className="flex justify-end gap-3 mt-6">
                      <button 
                        type="button"
                        onClick={fetchProfile}
                        className="px-4 py-2 text-sm text-gray-400 hover:text-white"
                      >
                        Reset
                  </button>
                      <button 
                        type="submit"
                        disabled={saving}
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                      >
                        {saving ? (
                          <>
                            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                            Saving...
                          </>
                        ) : 'Save Changes'}
                  </button>
                </div>
                  </form>
                )}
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
                    <form onSubmit={updatePassword} className="space-y-4">
                      {passwordError && (
                        <div className="bg-red-900/30 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm">
                          {passwordError}
                        </div>
                      )}
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Current Password</label>
                        <input
                          type="password"
                          name="currentPassword"
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                          className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">New Password</label>
                        <input
                          type="password"
                          name="newPassword"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                          className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                          required
                          minLength={8}
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Confirm New Password</label>
                        <input
                          type="password"
                          name="confirmPassword"
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                          className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                          required
                        />
                      </div>
                      <div className="flex justify-end mt-4">
                        <button 
                          type="submit"
                          disabled={changingPassword}
                          className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                        >
                          {changingPassword ? (
                            <>
                              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                              Changing Password...
                            </>
                          ) : 'Change Password'}
                        </button>
                    </div>
                    </form>
                  </div>

                  <div>
                    <h3 className="text-white font-medium mb-4">Two-Factor Authentication</h3>
                    <div className="flex items-center justify-between py-3 border-b border-gray-800">
                      <div>
                        <p className="text-gray-300">Enable 2FA</p>
                        <p className="text-sm text-gray-400">Add an extra layer of security to your account</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer"
                          onChange={(e) => toggle2FA(e.target.checked)}
                        />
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