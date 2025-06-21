'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { 
  MagnifyingGlassIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

// Define Student interface
interface Student {
  _id: string;
  studentName?: string;
  email?: string;
  registerNumber?: string;
  ugStream?: string;
  batch?: string;
  [key: string]: string | boolean | undefined | null; // Allow for additional dynamic properties
}

// Define error type for API errors
interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
  message?: string;
}

export default function StudentsClient() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          setError('Authentication required');
          setLoading(false);
          toast.error('Authentication required. Please log in.');
          return;
        }

        const loadingToast = toast.loading('Loading students...');

        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/getregistration`, {},{
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.success && response.data.register) {
          setStudents(response.data.register);
          toast.success(`${response.data.register.length} students loaded successfully`, { id: loadingToast });
        } else {
          setError('Failed to load students data');
          toast.error('Failed to load students data', { id: loadingToast });
        }
        setLoading(false);
      } catch (err: unknown) {
        const error = err as ApiError;
        const errorMessage = error.response?.data?.message || 'Failed to load students data';
        setError(errorMessage);
        toast.error(errorMessage);
        setLoading(false);
        console.error('Error fetching students:', error);
      }
    };

    fetchStudents();
  }, []);

  const filteredStudents = students.filter((student: Student) => 
    student.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.registerNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleViewStudent = (studentId: string) => {
    router.push(`/admin/dashboard/registration/${studentId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-150px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-400/10 p-4 rounded-lg">
          <h2 className="text-red-400 font-medium">Error</h2>
          <p className="text-red-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row justify-between gap-4">
        <h1 className="text-xl font-medium text-white">Students</h1>
        
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64 bg-gray-900 text-gray-300 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
          </div>
          
          {/* Add Student Button */}
          <button 
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-1 text-sm"
            onClick={() => toast.success('Add student functionality will be implemented soon!')}
          >
            <PlusIcon className="w-4 h-4" />
            Add Student
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-gray-900/50 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-gray-400 text-sm border-b border-gray-800">
                <th className="text-left py-4 px-6 font-normal">Name</th>
                <th className="text-left py-4 px-6 font-normal">Email</th>
                <th className="text-left py-4 px-6 font-normal">Register Number</th>
                <th className="text-left py-4 px-6 font-normal">Department</th>
                <th className="text-left py-4 px-6 font-normal">Batch</th>
                <th className="text-left py-4 px-6 font-normal">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student: Student) => (
                  <tr key={student._id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/30">
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="h-9 w-9 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center text-sm font-medium mr-3">
                          {student.studentName?.charAt(0) || 'S'}
                        </div>
                        <span className="text-gray-300">{student.studentName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-400">{student.email}</td>
                    <td className="py-4 px-6 text-gray-400">{student.registerNumber}</td>
                    <td className="py-4 px-6 text-gray-400">{student.ugStream}</td>
                    <td className="py-4 px-6 text-gray-400">{student.batch}</td>
                    <td className="py-4 px-6">
                      <a 
                        href="#" 
                        onClick={(e) => {
                          e.preventDefault();
                          handleViewStudent(student._id);
                          toast.loading(`Loading details for ${student.studentName}...`);
                        }} 
                        className="text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors"
                      >
                        View
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-400">
                    {searchTerm ? 'No students match your search' : 'No students found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {filteredStudents.length > 0 && (
          <div className="px-6 py-3 border-t border-gray-800 flex items-center justify-between">
            <div className="text-sm text-gray-400">
              Showing <span className="text-gray-300">1</span> to <span className="text-gray-300">{filteredStudents.length}</span> of <span className="text-gray-300">{filteredStudents.length}</span> students
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 rounded border border-gray-700 text-gray-400 text-sm disabled:opacity-50">
                Previous
              </button>
              <button className="px-3 py-1 rounded border border-gray-700 text-gray-400 text-sm disabled:opacity-50">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 