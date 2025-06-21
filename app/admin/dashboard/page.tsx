'use client';

import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import dynamic from 'next/dynamic';
import { ApexOptions } from 'apexcharts';

// Import ApexCharts on client side only
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

export default function Dashboard() {
  // Performance Chart Options
  const performanceOptions: ApexOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false },
      background: 'transparent'
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: '40%',
      }
    },
    colors: ['#7C3AED'],
    grid: {
      borderColor: '#1F2937',
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } }
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: ['1 Jun', '2 Jun', '3 Jun', '4 Jun', '5 Jun', '6 Jun', '7 Jun'],
      labels: {
        style: { colors: '#9CA3AF', fontSize: '12px' }
      },
      axisBorder: { show: false },
      axisTicks: { show: false }
    },
    yaxis: {
      labels: {
        style: { colors: '#9CA3AF', fontSize: '12px' },
        formatter: (value) => `${value}%`
      }
    },
    tooltip: { enabled: false }
  };

  // Attendance Chart Options
  const attendanceOptions: ApexOptions = {
    chart: {
      type: 'donut',
      background: 'transparent'
    },
    colors: ['#7C3AED', '#F97316', '#EF4444'],
    labels: ['Present', 'On Leave', 'Absent'],
    stroke: { width: 0 },
    dataLabels: { enabled: false },
    legend: { show: false },
    plotOptions: {
      pie: {
        donut: {
          size: '85%',
          labels: {
            show: true,
            name: { show: false },
            value: {
              show: true,
              fontSize: '24px',
              fontWeight: 600,
              color: '#fff',
              offsetY: -10
            },
            total: {
              show: true,
              label: 'Total Employee',
              fontSize: '12px',
              color: '#9CA3AF'
            }
          }
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-white">Dashboard</h1>
          <p className="text-sm text-gray-400">Here is today&apos;s report and performances</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-400">for 1 Jan-30</span>
            <span className="text-gray-400">Monthly</span>
            <span className="text-gray-400">All Segment</span>
          </div>
          <button className="bg-purple-600 text-white px-3 py-1.5 text-sm rounded-lg">
            AI Assistant
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { title: 'Total Employees', value: '12600', change: '+25% from last quarter' },
          { title: 'Job Application', value: '1186', change: '+35% from last quarter' },
          { title: 'New Employees', value: '22', change: '+25% from last quarter' },
          { title: 'Satisfaction Rate', value: '89.9%', change: '+18% from last quarter' },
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

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-4">
        {/* Employee Performance Chart */}
        <div className="bg-gray-900/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-medium text-white">Employee Performance</h2>
            <div className="flex items-center gap-3">
              <select className="bg-gray-800 text-gray-400 text-sm rounded-lg px-3 py-1.5 border border-gray-700">
                <option>Weekly</option>
              </select>
              <button className="text-gray-500">
                <EllipsisHorizontalIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="h-[200px]">
            <Chart
              type="bar"
              height="100%"
              series={[{ name: 'Performance', data: [40, 35, 35, 50, 40, 30, 45] }]}
              options={performanceOptions}
            />
          </div>
        </div>

        {/* Employee Attendance Chart */}
        <div className="bg-gray-900/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-medium text-white">Employee Attendance</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">6 June 2024</span>
              <button className="text-gray-500">
                <EllipsisHorizontalIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="w-[180px] h-[180px]">
              <Chart
                type="donut"
                height="100%"
                series={[12562, 25, 40]}
                options={attendanceOptions}
              />
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Present</span>
                    <span className="text-gray-300">12562</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">On Leave</span>
                    <span className="text-gray-300">25</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Absent</span>
                    <span className="text-gray-300">4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button className="w-full mt-4 py-2 text-sm text-gray-400 border border-gray-800 rounded-lg hover:bg-gray-800/50">
            View Full Details
          </button>
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-gray-900/50 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-medium text-white">Employees</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">All Employee</span>
            <button className="text-gray-500">
              <EllipsisHorizontalIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-gray-800">
              <th className="text-left pb-3 font-normal">ID</th>
              <th className="text-left pb-3 font-normal">Employee Name</th>
              <th className="text-left pb-3 font-normal">Role</th>
              <th className="text-left pb-3 font-normal">Contract</th>
              <th className="text-left pb-3 font-normal">Team</th>
              <th className="text-left pb-3 font-normal">Workplace</th>
              <th className="text-left pb-3 font-normal">Status</th>
              <th className="text-left pb-3 font-normal">Attendance Rate</th>
              <th className="text-left pb-3 font-normal"></th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr>
              <td className="py-3 text-gray-400">#ZY9583</td>
              <td className="py-3 text-gray-300">Austin McCoy</td>
              <td className="py-3 text-gray-400">UX Engineer</td>
              <td className="py-3 text-gray-400">Full Time</td>
              <td className="py-3 text-gray-400">Team Alpha</td>
              <td className="py-3 text-gray-400">Remote</td>
              <td className="py-3">
                <span className="px-2 py-1 text-xs rounded-full bg-green-400/10 text-green-400">
                  Active
                </span>
              </td>
              <td className="py-3">
                <div className="w-24 h-1.5 bg-gray-800 rounded-full">
                  <div className="w-[83%] h-full bg-purple-600 rounded-full"></div>
                </div>
              </td>
              <td className="py-3">
                <button className="text-gray-500">
                  <EllipsisHorizontalIcon className="w-5 h-5" />
                </button>
              </td>
            </tr>
            <tr>
              <td className="py-3 text-gray-400">#ZY9582</td>
              <td className="py-3 text-gray-300">Darlene Robertson</td>
              <td className="py-3 text-gray-400">Sales Manager</td>
              <td className="py-3 text-gray-400">Part-time</td>
              <td className="py-3 text-gray-400">Team Phone</td>
              <td className="py-3 text-gray-400">On-site</td>
              <td className="py-3">
                <span className="px-2 py-1 text-xs rounded-full bg-green-400/10 text-green-400">
                  Active
                </span>
              </td>
              <td className="py-3">
                <div className="w-24 h-1.5 bg-gray-800 rounded-full">
                  <div className="w-[55%] h-full bg-purple-600 rounded-full"></div>
                </div>
              </td>
              <td className="py-3">
                <button className="text-gray-500">
                  <EllipsisHorizontalIcon className="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}