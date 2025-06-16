'use client';

import { useEffect, useState } from 'react';
import { EllipsisHorizontalIcon, PlusIcon } from '@heroicons/react/24/outline';
import axios from 'axios';

interface StaffFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
  department: string;
}

interface Staff {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  department: string;
  status: 'active' | 'inactive';
      createdAt: string;
}

export default function StaffsClient() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [staffs, setStaffs] = useState<Staff[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [formData, setFormData] = useState<StaffFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: '',
    department: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/staff`, formData,{
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if(response.data.success){
        setShowAddModal(false);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          password: '',
          role: '',
          department: ''
        });
      }
      console.log(response.data);
    } catch (error) {
      console.error('Error adding staff:', error);
    }
  };

  const handleDeleteStaff = async (staffId: string) => {
    try {
      const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/admin/staff/${staffId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if(response.data.success) {
        setStaffs(staffs.filter(staff => staff._id !== staffId));
      }
    } catch (error) {
      console.error('Error deleting staff:', error);
    }
  };

  useEffect(()=>{
    const fetchStaffs = async()=>{
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/getstaff`,{
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if(response.data.success){
        setStaffs(response.data.Staffs);
      }
    };
    fetchStaffs();
  },[]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeMenu && !(event.target as Element).closest('.relative')) {
        setActiveMenu(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [activeMenu]);

  const filteredStaffs = staffs.filter(staff => {
    const matchesSearch = 
      (staff.firstName + ' ' + staff.lastName).toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff._id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = !selectedDepartment || staff.department === selectedDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  const calculateStats = () => {
    const totalStaffs = staffs.length;
    const activeStaffs = staffs.filter(staff => staff.status === 'active').length;
    const uniqueDepartments = new Set(staffs.map(staff => staff.department)).size;
    
    // Calculate new joins this month
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const newJoins = staffs.filter(staff => {
      const joinDate = new Date(staff.createdAt);
      return joinDate >= firstDayOfMonth;
    }).length;

    return {
      total: {
        value: totalStaffs.toString(),
        change: `+${newJoins} this month`
      },
      active: {
        value: activeStaffs.toString(),
        change: `${Math.round((activeStaffs / totalStaffs) * 100)}% of total`
      },
      departments: {
        value: uniqueDepartments.toString(),
        change: 'departments total'
      },
      new: {
        value: newJoins.toString(),
        change: 'this month'
      }
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-white">Staffs</h1>
          <p className="text-sm text-gray-400">Manage your staff members</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          <PlusIcon className="w-4 h-4" />
          Add New Staff
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { id: 'total', title: 'Total Staffs', ...calculateStats().total },
          { id: 'active', title: 'Active Staffs', ...calculateStats().active },
          { id: 'departments', title: 'Departments', ...calculateStats().departments },
          { id: 'new', title: 'New Joins', ...calculateStats().new },
        ].map((stat) => (
          <div key={stat.id} className="bg-gray-900/50 rounded-xl p-4">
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

      {/* Staff List */}
      <div className="bg-gray-900/50 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-medium text-white">Staff List</h2>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-800 text-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
            />
            <select 
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="bg-gray-800 text-gray-400 text-sm rounded-lg px-3 py-2 border border-gray-700"
            >
              <option value="">All Departments</option>
              <option value="Computer Science and Engineering">Computer Science and Engineering</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Computer Science and Business System">Computer Science and Business System</option>
              <option value="Artificial Intelligence and Data Science">Artificial Intelligence and Data Science</option>
              <option value="Electronics and Communication Engineering">Electronics and Communication Engineering</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
            </select>
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-gray-800">
              <th className="text-left pb-3 px-4 font-normal w-1/4">ID</th>
              <th className="text-left pb-3 px-4 font-normal w-1/6">Name</th>
              <th className="text-left pb-3 px-4 font-normal w-1/6">Email</th>
              <th className="text-left pb-3 px-4 font-normal w-24">Role</th>
              <th className="text-left pb-3 px-4 font-normal w-1/6">Department</th>
              <th className="text-left pb-3 px-4 font-normal w-24">Join Date</th>
              <th className="text-left pb-3 px-4 font-normal w-12"></th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filteredStaffs.map((staff) => (
              <tr key={staff._id}>
                <td className="py-3 px-4 text-gray-400 truncate">{staff._id}</td>
                <td className="py-3 px-4 text-gray-300">{staff.firstName} {staff.lastName}</td>
                <td className="py-3 px-4 text-gray-400 truncate">{staff.email}</td>
                <td className="py-3 px-4 text-gray-400">{staff.role}</td>
                <td className="py-3 px-4 text-gray-400">{staff.department}</td>
                <td className="py-3 px-4 text-gray-400">{new Date(staff.createdAt).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })}</td>
                <td className="py-3 relative">
                  <button 
                    className="text-gray-500 hover:text-gray-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMenu(activeMenu === staff._id ? null : staff._id);
                    }}
                  >
                    <EllipsisHorizontalIcon className="w-5 h-5" />
                  </button>
                  {activeMenu === staff._id && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg py-1 z-10">
                      <button
                        className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                        onClick={() => {/* TODO: Implement edit */}}
                      >
                        Edit Staff
                      </button>
                      <button
                        className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700"
                        onClick={() => {
                          handleDeleteStaff(staff._id);
                          setActiveMenu(null);
                        }}
                      >
                        Delete Staff
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-gray-900 rounded-xl p-6 w-[500px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-medium text-white">Add New Staff</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                    placeholder="Enter password"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Role</label>
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                    placeholder="Enter role"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Department</label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                  >
                    <option key="default" value="">Select department</option>
                    <option key="cse" value="Computer Science and Engineering">Computer Science and Engineering</option>
                    <option key="it" value="Information Technology">Information Technology</option>
                    <option key="csbs" value="Computer Science and Business System">Computer Science and Business System</option>
                    <option key="aids" value="Artificial Intelligence and Data Science">Artificial Intelligence and Data Science</option>
                    <option key="ece" value="Electronics and Communication Engineering">Electronics and Communication Engineering</option>
                    <option key="mech" value="Mechanical Engineering">Mechanical Engineering</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Add Staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
} 