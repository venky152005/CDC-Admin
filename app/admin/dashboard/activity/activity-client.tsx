'use client';

import { useState, useEffect } from 'react';
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

interface Activity {
  id: string;
  type: 'application' | 'interview' | 'event' | 'update' | 'registration' | 'staff';
  title: string;
  description: string;
  timestamp: string;
  status?: 'pending' | 'completed' | 'cancelled';
  user?: {
    name: string;
    avatar: string;
  };
}

// Define interfaces for API responses
interface RegistrationData {
  _id?: string;
  studentName: string;
  ugStream?: string;
  createdAt?: string;
  isAccepted?: boolean;
}

interface StaffData {
  _id?: string;
  firstName: string;
  lastName: string;
  department?: string;
  createdAt?: string;
  status?: 'pending' | 'completed' | 'cancelled';
}

// Helper function to convert API data to Activity format
const mapToActivities = (data: (RegistrationData | StaffData)[]): Activity[] => {
  if (!data || !Array.isArray(data)) return [];
  
  return data.map((item, index) => {
    // For registration data
    if ('studentName' in item) {
      return {
        id: item._id || `reg-${index}`,
        type: 'registration',
        title: 'New Registration',
        description: `${item.studentName} registered from ${item.ugStream || 'Unknown Department'}`,
        timestamp: item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Recently',
        status: item.isAccepted ? 'completed' : 'pending',
        user: {
          name: item.studentName || 'Student',
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(item.studentName || 'Student')}&background=818cf8&color=fff`
        }
      };
    }
    
    // For staff data
    if ('firstName' in item && 'lastName' in item) {
      return {
        id: item._id || `staff-${index}`,
        type: 'staff',
        title: 'Staff Activity',
        description: `${item.firstName} ${item.lastName} from ${item.department || 'Unknown Department'}`,
        timestamp: item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Recently',
        status: item.status || 'completed',
        user: {
          name: `${item.firstName} ${item.lastName}`,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(item.firstName + '+' + item.lastName)}&background=818cf8&color=fff`
        }
      };
    }
    
    // Default fallback
    return {
      id: `act-${index}`,
      type: 'update',
      title: 'System Update',
      description: 'System activity recorded',
      timestamp: 'Recently',
      status: 'completed'
    };
  });
};

export default function ActivityClient() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activityType, setActivityType] = useState('all');

  // Fetch activities from multiple endpoints
  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      
      const loadingToast = toast.loading('Loading activities...');
      
      try {
        // Create an array to store all activities
        let allActivities: Activity[] = [];
        
        // Fetch registrations
        try {
          const registrationResponse = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/admin/getregistration`, 
            {},
            {
              headers: { 
                'Content-Type': 'application/json',
              },
              withCredentials: true
            }
          );
          
          if (registrationResponse.data.success && registrationResponse.data.register) {
            const registrationActivities = mapToActivities(registrationResponse.data.register);
            allActivities = [...allActivities, ...registrationActivities];
          }
        } catch (err) {
          console.error('Error fetching registrations:', err);
        }
        
        // Fetch staff data
        try {
          const staffResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/admin/getstaff`,
            {
              headers: { 
                'Content-Type': 'application/json',
              },
              withCredentials: true
            }
          );
          
          if (staffResponse.data.success && staffResponse.data.Staffs) {
            const staffActivities = mapToActivities(staffResponse.data.Staffs);
            allActivities = [...allActivities, ...staffActivities];
          }
        } catch (err) {
          console.error('Error fetching staff data:', err);
        }
        
        // Sort activities by timestamp (most recent first)
        allActivities.sort((a, b) => {
          // Convert string timestamps to Date objects for comparison
          const dateA = new Date(a.timestamp);
          const dateB = new Date(b.timestamp);
          return dateB.getTime() - dateA.getTime();
        });
        
        setActivities(allActivities);
        toast.success(`${allActivities.length} activities loaded`, { id: loadingToast });
      } catch (err: unknown) {
        const errorMessage = axios.isAxiosError(err) && err.response?.data?.message 
          ? err.response.data.message 
          : 'Failed to load activities';
        setError(errorMessage);
        toast.error(errorMessage, { id: loadingToast });
        console.error('Error fetching activities:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  // Filter activities based on selected type
  const filteredActivities = activityType === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === activityType);

  // Calculate statistics
  const calculateStats = () => {
    const total = activities.length;
    const pending = activities.filter(a => a.status === 'pending').length;
    const completed = activities.filter(a => a.status === 'completed').length;
    const cancelled = activities.filter(a => a.status === 'cancelled').length;
    
    // Calculate percentages
    const pendingPercent = total ? Math.round((pending / total) * 100) : 0;
    const completedPercent = total ? Math.round((completed / total) * 100) : 0;
    const cancelledPercent = total ? Math.round((cancelled / total) * 100) : 0;
    
    return {
      total: { value: total.toString(), change: `${activities.length > 0 ? '+' + Math.min(activities.length, 12) : '0'} this week` },
      pending: { value: pending.toString(), change: `${pendingPercent}% of total` },
      completed: { value: completed.toString(), change: `${completedPercent}% of total` },
      cancelled: { value: cancelled.toString(), change: `${cancelledPercent}% of total` },
    };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'completed':
        return 'text-green-400 bg-green-400/10';
      case 'cancelled':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-white">Activity</h1>
          <p className="text-sm text-gray-400">Track all activities and events</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            className="bg-gray-900 text-gray-400 text-sm rounded-lg px-3 py-1.5 border border-gray-800"
            value={activityType}
            onChange={(e) => setActivityType(e.target.value)}
          >
            <option value="all">All Activities</option>
            <option value="registration">Registrations</option>
            <option value="staff">Staff Activities</option>
            <option value="application">Applications</option>
            <option value="interview">Interviews</option>
            <option value="event">Events</option>
            <option value="update">Updates</option>
          </select>
          <button 
            onClick={() => setActivityType('all')} 
            className="bg-purple-600 text-white px-4 py-1.5 text-sm rounded-lg"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Activity Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { id: 'total', title: 'Total Activities', ...calculateStats().total },
          { id: 'pending', title: 'Pending', ...calculateStats().pending },
          { id: 'completed', title: 'Completed', ...calculateStats().completed },
          { id: 'cancelled', title: 'Cancelled', ...calculateStats().cancelled },
        ].map((stat, index) => (
          <div key={index} className="bg-gray-900/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm text-gray-400">{stat.title}</h3>
              <button className="text-gray-500">
                <EllipsisHorizontalIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-semibold text-white">{stat.value}</div>
              <div className="text-xs text-green-500">{stat.change}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Activity List */}
      <div className="bg-gray-900/50 rounded-xl">
        <div className="p-4 border-b border-gray-800">
          <h2 className="text-lg font-medium text-white">Recent Activities</h2>
        </div>
        <div className="p-4">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-400">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm"
              >
                Retry
              </button>
            </div>
          ) : filteredActivities.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">No activities found</p>
            </div>
          ) : (
          <div className="space-y-4">
              {filteredActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-4 rounded-lg bg-gray-800/50"
              >
                {activity.user && (
                  <div className="relative w-10 h-10">
                    <Image
                      src={activity.user.avatar}
                      alt={activity.user.name}
                      fill
                      sizes="40px"
                      className="rounded-lg object-cover"
                      unoptimized // Since we're using a UI avatar generator service
                    />
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-white font-medium">{activity.title}</h3>
                    {activity.status && (
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                          activity.status
                        )}`}
                      >
                        {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{activity.description}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    {activity.user && (
                      <>
                        <span>{activity.user.name}</span>
                        <span>•</span>
                      </>
                    )}
                    <span>{activity.timestamp}</span>
                      <span>•</span>
                      <span className="capitalize">{activity.type}</span>
                  </div>
                </div>
                <button className="text-gray-500">
                  <EllipsisHorizontalIcon className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
          )}
        </div>
      </div>
    </div>
  );
}