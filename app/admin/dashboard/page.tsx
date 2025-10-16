'use client';

import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ApexOptions } from 'apexcharts';
import { useRouter } from 'next/navigation';
import axios from "axios";

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
  message?: string;
}

interface Registration {
    _id?: string;
    studentName: string;
    registerNumber: string;
    ugDegree: string;
    ugStream: string;
    gender: string;
    dob: string;
    batch: string;
    tenthScore: string;
    tenthYOP: string;
    twelthScore: string;
    twelthYOP: string;
    diplomaScore: string;
    diplomaYOP: string;
    ugScoreCGPA: string;
    email: string;
    phone: string;
    parentMobile: string;
    nativeLocation: string;
    interestedStream: string;
    aadharNumber: string;
    panNumber: string;
    anyOnlineCourse: string;
    activeBacklogs:string;
    isAccepted: Boolean;
};

interface staff{
  _id?: string;
  firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: string;
    department: string;
    createdAt: Date;
    updatedAt: Date;
};

interface Activity {
  id: string;
  role?: string;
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

export default function Dashboard() {
  const router = useRouter();
  const [ error, setError ] = useState('');
  const [ registrations, setRegistration] = useState<Registration[]>([]);
  const [ students, setStudents ] = useState([]);
  const [ newstudents, setNewStudents ] = useState([]);
  const [ staffs, setStaffs ] = useState<staff[]>([]);
  const [ chartData, setChartData ] = useState<number[]>([]);
  const [ chartLabels, setChartLabels ] = useState<string[]>([]);

  useEffect(() => {
    const fetchRegistrations = async () => {
       try {
        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/getregistration`, {},{
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true
        });

        if (response.data.success && response.data.register) {
          setRegistration(response.data.register);
          const data = response.data.register;
          const registrationsByDate: Record<string, number> = {};
          data.forEach((reg: any) => {
          const date = new Date(reg.createdAt).toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          });
          registrationsByDate[date] = (registrationsByDate[date] || 0) + 1;
         });

        const chartLabels = Object.keys(registrationsByDate);
        const chartData = Object.values(registrationsByDate);

        setChartLabels(chartLabels);
        setChartData(chartData);

          console.log("registration:",registrations);
          toast.success(`${response.data.register.length} students loaded successfully`);
        } else {
          setError('Failed to load students data');
          toast.error('Failed to load students data');
        }
      } catch (err: unknown) {
        const error = err as ApiError;
        const errorMessage = error.response?.data?.message || 'Failed to load students data';
        setError(errorMessage);
        toast.error(errorMessage);
        console.error('Error fetching students:', error);
      }
    }

    fetchRegistrations();

    const fetchStudents = async ()=>{
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/getstudents`,{
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true, 
        });   
        setStudents(response.data.students);
const students = response.data.students || []; // ensure it's from your API

const sevenDaysAgo = new Date();
sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

const recentStudents = students.filter((student: any) => {
  const createdAt = new Date(student.createdAt);
  return createdAt.getTime() >= sevenDaysAgo.getTime();
});

setNewStudents(recentStudents.length); 
      } catch {
        toast.error("Failed to fetch students");
      }
    };

    fetchStudents();

     const fetchStaffs = async()=>{
          const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/getstaff`,{
            headers: {
              'Content-Type': 'application/json',
            },
            withCredentials: true
          });
          if(response.data.success){
            setStaffs(response.data.Staffs);
          }
        };

        fetchStaffs();
  },[]);

  const getLast7Days = () => {
  const days: string[] = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);

    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' }); // Jun, Jul, etc.

    days.push(`${day} ${month}`);
  }

  return days;
};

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
      categories: getLast7Days(),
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

  const attendanceOptions: ApexOptions = {
    chart: {
      type: 'donut',
      background: 'transparent'
    },
    colors: ['#7C3AED', '#F97316', '#EF4444'],
    labels: ['Registration', 'Staffs', 'Students'],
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
          { title: 'Total Students', value: students.length, change: '+25% from last quarter' },
          { title: 'Student Registration', value: registrations.length, change: '+35% from last quarter' },
          { title: 'New Students', value: newstudents, change: '+25% from last quarter' },
          { title: 'Staffs', value: staffs.length, change: '+18% from last quarter' },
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
            <h2 className="text-base font-medium text-white">Recent Registration</h2>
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
              series={[{ name: 'Registration', data: chartData }]}
              categories={chartLabels}
              options={performanceOptions}
            />
          </div>
        </div>

        {/* Employee Attendance Chart */}
        <div className="bg-gray-900/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-medium text-white">Overall Report</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">{new Date().toLocaleDateString('en-GB', {day: 'numeric',month: 'long',year: 'numeric',})}</span>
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
                series={[registrations.length, staffs.length, students.length]}
                options={attendanceOptions}
              />
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Registration</span>
                    <span className="text-gray-300">{registrations.length}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Staffs</span>
                    <span className="text-gray-300">{staffs.length}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Students</span>
                    <span className="text-gray-300">{students.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button onClick={() => {
            router.push('/admin/dashboard/registration');
          }} className="w-full mt-4 py-2 text-sm text-gray-400 border border-gray-800 rounded-lg hover:bg-gray-800/50">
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
              <th className="text-left pb-3 font-normal">Department</th>
              <th className="text-left pb-3 font-normal">Status</th>
              <th className="text-left pb-3 font-normal"></th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr>
              <td className="py-3 text-gray-400">{staffs[0]?._id}</td>
              <td className="py-3 text-gray-300">{staffs[0]?.firstName}</td>
              <td className="py-3 text-gray-400">{staffs[0]?.role}</td>
              <td className="py-3 text-gray-400">{staffs[0]?.department}</td>
              <td className="py-3 text-gray-400">Active</td>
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
              <td className="py-3 text-gray-400">{registrations[0]?._id}</td>
              <td className="py-3 text-gray-300">{registrations[0]?.studentName}</td>
              <td className="py-3 text-gray-400">Student</td>
              <td className="py-3 text-gray-400">{registrations[0]?.ugDegree} {registrations[0]?.ugStream}</td>
              <td className="py-3 text-gray-400">Active</td>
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