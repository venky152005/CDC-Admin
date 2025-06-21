'use client';

import { useState } from 'react';
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

interface Activity {
  id: string;
  type: 'application' | 'interview' | 'event' | 'update';
  title: string;
  description: string;
  timestamp: string;
  status?: 'pending' | 'completed' | 'cancelled';
  user?: {
    name: string;
    avatar: string;
  };
}

export default function ActivityClient() {
  const [activities] = useState<Activity[]>([
    {
      id: 'act1',
      type: 'application',
      title: 'New Job Application',
      description: 'Applied for Software Engineer position at Tech Corp',
      timestamp: '2 hours ago',
      status: 'pending',
      user: {
        name: 'John Cooper',
        avatar: 'https://ui-avatars.com/api/?name=John+Cooper&background=818cf8&color=fff'
      }
    },
    {
      id: 'act2',
      type: 'interview',
      title: 'Interview Scheduled',
      description: 'Technical interview with Design Team',
      timestamp: '5 hours ago',
      status: 'completed',
      user: {
        name: 'Sarah Wilson',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=818cf8&color=fff'
      }
    },
    {
      id: 'act3',
      type: 'event',
      title: 'Career Fair',
      description: 'Annual Tech Career Fair Registration Open',
      timestamp: '1 day ago',
      status: 'pending'
    },
    {
      id: 'act4',
      type: 'update',
      title: 'Profile Updated',
      description: 'Updated resume and skills section',
      timestamp: '2 days ago',
      status: 'completed',
      user: {
        name: 'Alex Thompson',
        avatar: 'https://ui-avatars.com/api/?name=Alex+Thompson&background=818cf8&color=fff'
      }
    }
  ]);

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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-white">Activity</h1>
          <p className="text-sm text-gray-400">Track all activities and events</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-gray-900 text-gray-400 text-sm rounded-lg px-3 py-1.5 border border-gray-800">
            <option>All Activities</option>
            <option>Applications</option>
            <option>Interviews</option>
            <option>Events</option>
            <option>Updates</option>
          </select>
          <button className="bg-purple-600 text-white px-4 py-1.5 text-sm rounded-lg">
            Filter
          </button>
        </div>
      </div>

      {/* Activity Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { title: 'Total Activities', value: '156', change: '+12 this week' },
          { title: 'Pending', value: '28', change: '18% of total' },
          { title: 'Completed', value: '124', change: '79% of total' },
          { title: 'Cancelled', value: '4', change: '3% of total' },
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
          <div className="space-y-4">
            {activities.map((activity) => (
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
                  </div>
                </div>
                <button className="text-gray-500">
                  <EllipsisHorizontalIcon className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}