'use client';

import { useEffect, useState } from 'react';
import { EllipsisHorizontalIcon, PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import axios from 'axios';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';

interface Student {
  _id: string;
  name: string;
  department: string;
  year: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface StudentFormData {
  name: string;
  email: string;
  department: string;
  year: string;
}

export default function UserManagementClient() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState<StudentFormData>({
    name: '',
    email: '',
    department: '',
    year: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/addstudent`, formData, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true
      });
      
      if (response.data.success) {
        setShowAddModal(false);
        fetchStudents();
        resetForm();
      }
    } catch (error) {
      console.error('Error adding student:', error);
      setError('Failed to add student. Please try again.');
    }
  };

  const handleEditStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    
    try {
      const response = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/admin/student/${selectedStudent._id}`, formData, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true
      });
      
      if (response.data.success) {
        setShowEditModal(false);
        fetchStudents();
        resetForm();
      }
    } catch (error) {
      console.error('Error updating student:', error);
      setError('Failed to update student. Please try again.');
    }
  };

  const handleDeleteStudent = async () => {
    if (!selectedStudent) return;
    
    try {
      const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/admin/student/${selectedStudent._id}`, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true
      });
      
      if (response.data.success) {
        setShowDeleteModal(false);
        setStudents(students.filter(student => student._id !== selectedStudent._id));
        setSelectedStudent(null);
      }
    } catch (error) {
      console.error('Error deleting student:', error);
      setError('Failed to delete student. Please try again.');
    }
  };

  const openEditModal = (student: Student) => {
    setSelectedStudent(student);
    setFormData({
      name: student.name,
      email: student.email,
      department: student.department.trim(), // Trim to handle departments with leading spaces
      year: student.year.trim() // Trim to handle years with leading/trailing spaces
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (student: Student) => {
    setSelectedStudent(student);
    setShowDeleteModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      department: '',
      year: ''
    });
    setSelectedStudent(null);
    setError('');
  };

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/getstudents`, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true
      });
      
      console.log('API Response:', response.data);
      
      // Handle both response formats
      if (response.data.students) {
        setStudents(response.data.students);
      } else {
        setStudents(response.data);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
      setError('Failed to load students. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student._id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = !selectedDepartment || student.department.trim() === selectedDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  // Get unique departments for the filter dropdown
  const departments = [...new Set(students.map(student => student.department.trim()))];

  const calculateStats = () => {
    const totalStudents = students.length;
    
    // Count students by department
    const departmentCounts: Record<string, number> = {};
    students.forEach(student => {
      const dept = student.department.trim();
      departmentCounts[dept] = (departmentCounts[dept] || 0) + 1;
    });
    
    // Find the most common department
    let mostCommonDept = '';
    let highestCount = 0;
    Object.entries(departmentCounts).forEach(([dept, count]) => {
      if (count > highestCount) {
        mostCommonDept = dept;
        highestCount = count;
        console.log('Most common department so far:', mostCommonDept, 'with count:', highestCount);
      }
    });
    
    // Calculate new joins this month
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const newJoins = students.filter(student => {
      const joinDate = new Date(student.createdAt);
      return joinDate >= firstDayOfMonth;
    }).length;

    return {
      total: {
        value: totalStudents.toString(),
        change: `+${newJoins} this month`
      },
      it: {
        value: (departmentCounts['IT'] || 0).toString(),
        change: `${Math.round(((departmentCounts['IT'] || 0) / totalStudents) * 100) || 0}% of total`
      },
      ece: {
        value: (departmentCounts['ECE'] || 0).toString(),
        change: `${Math.round(((departmentCounts['ECE'] || 0) / totalStudents) * 100) || 0}% of total`
      },
      new: {
        value: newJoins.toString(),
        change: 'this month'
      }
    };
  };

  const renderStudentForm = (onSubmit: (e: React.FormEvent) => Promise<void>) => (
    <form onSubmit={onSubmit} className="space-y-4">
      {error && <div className="text-red-500 text-sm">{error}</div>}
      
      <div>
        <Label htmlFor="name" className="text-sm text-gray-300">Full Name</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          className="bg-gray-800 border-gray-700 text-gray-300"
          required
        />
      </div>
      
      <div>
        <Label htmlFor="email" className="text-sm text-gray-300">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          className="bg-gray-800 border-gray-700 text-gray-300"
          required
        />
      </div>
      
      <div>
        <Label htmlFor="department" className="text-sm text-gray-300">Department</Label>
        <select
          id="department"
          name="department"
          value={formData.department}
          onChange={handleInputChange}
          className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-gray-300"
          required
        >
          <option value="">Select Department</option>
          <option value="IT">Information Technology</option>
          <option value="CSE">Computer Science and Engineering</option>
          <option value="ECE">Electronics and Communication Engineering</option>
          <option value="CSBS">Computer Science and Business System</option>
          <option value="AIDS">Artificial Intelligence and Data Science</option>
          <option value="MECH">Mechanical Engineering</option>
        </select>
      </div>
      
      <div>
        <Label htmlFor="year" className="text-sm text-gray-300">Year</Label>
        <select
          id="year"
          name="year"
          value={formData.year}
          onChange={handleInputChange}
          className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-gray-300"
          required
        >
          <option value="">Select Year</option>
          <option value="1st year">1st Year</option>
          <option value="2nd year">2nd Year</option>
          <option value="3rd year">3rd Year</option>
          <option value="4th year">4th Year</option>
        </select>
      </div>
      
      <div className="flex justify-end gap-3 pt-4">
        <Button 
          type="button" 
          onClick={() => {
            setShowAddModal(false);
            setShowEditModal(false);
            resetForm();
          }}
          variant="outline"
          className="text-gray-300 border-gray-600"
        >
          Cancel
        </Button>
        <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
          {showEditModal ? 'Update Student' : 'Add Student'}
        </Button>
      </div>
    </form>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-white">User Management</h1>
          <p className="text-sm text-gray-400">Manage students in the system</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          <PlusIcon className="w-4 h-4" />
          Add New Student
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { id: 'total', title: 'Total Students', ...calculateStats().total },
          { id: 'it', title: 'IT Department', ...calculateStats().it },
          { id: 'ece', title: 'ECE Department', ...calculateStats().ece },
          { id: 'new', title: 'New Students', ...calculateStats().new },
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

      {/* Student List */}
      <div className="bg-gray-900/50 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-medium text-white">Student List</h2>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search students..."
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
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>
        
        {renderStudentTable(filteredStudents)}
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={() => setShowAddModal(false)}>
          <div className="bg-gray-900 p-6 rounded-xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-medium text-white mb-4">Add New Student</h2>
            {renderStudentForm(handleAddStudent)}
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={() => setShowEditModal(false)}>
          <div className="bg-gray-900 p-6 rounded-xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-medium text-white mb-4">Edit Student</h2>
            {renderStudentForm(handleEditStudent)}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={() => setShowDeleteModal(false)}>
          <div className="bg-gray-900 p-6 rounded-xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-medium text-white mb-4">Confirm Deletion</h2>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete student {selectedStudent?.name}? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button 
                onClick={() => setShowDeleteModal(false)}
                variant="outline"
                className="text-gray-300 border-gray-600"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleDeleteStudent}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete Student
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  function renderStudentTable(students: Student[]) {
    if (loading) {
      return (
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-10">
          <p className="text-red-500">{error}</p>
          <Button onClick={fetchStudents} className="mt-4 bg-purple-600 hover:bg-purple-700">
            Retry
          </Button>
        </div>
      );
    }

    if (students.length === 0) {
      return (
        <div className="text-center py-10 text-gray-400">
          No students found matching your criteria
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-gray-800">
              <th className="text-left pb-3 px-4 font-normal">ID</th>
              <th className="text-left pb-3 px-4 font-normal">Name</th>
              <th className="text-left pb-3 px-4 font-normal">Email</th>
              <th className="text-left pb-3 px-4 font-normal">Department</th>
              <th className="text-left pb-3 px-4 font-normal">Year</th>
              <th className="text-left pb-3 px-4 font-normal">Created</th>
              <th className="text-right pb-3 px-4 font-normal">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {students.map((student) => (
              <tr key={student._id} className="border-b border-gray-800/50">
                <td className="py-3 px-4 text-gray-400 truncate max-w-[100px]">{student._id}</td>
                <td className="py-3 px-4 text-gray-300">{student.name}</td>
                <td className="py-3 px-4 text-gray-400 truncate max-w-[150px]">{student.email}</td>
                <td className="py-3 px-4">
                  <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                    student.department.trim() === 'IT' 
                      ? 'bg-purple-500/20 text-purple-400' 
                      : student.department.trim() === 'ECE'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {student.department}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-400">{student.year}</td>
                <td className="py-3 px-4 text-gray-400">
                  {new Date(student.createdAt).toLocaleDateString()}
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => openEditModal(student)}
                      className="p-1 text-gray-400 hover:text-white"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openDeleteModal(student)}
                      className="p-1 text-gray-400 hover:text-red-500"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
} 