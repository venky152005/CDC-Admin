'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { 
  ArrowLeftIcon,
  UserIcon,
  EnvelopeIcon,
  IdentificationIcon,
  AcademicCapIcon,
  PhoneIcon,
  CalendarIcon,
  MapPinIcon,
  DocumentTextIcon,
  CreditCardIcon,
  CheckCircleIcon,
  XCircleIcon,
  PencilIcon
} from '@heroicons/react/24/outline';

// Define Student interface
interface Student {
  _id: string;
  studentName?: string;
  gender?: string;
  dob?: string;
  email?: string;
  phone?: string;
  parentMobile?: string;
  nativeLocation?: string;
  registerNumber?: string;
  ugDegree?: string;
  ugStream?: string;
  batch?: string;
  tenthScore?: string;
  tenthYOP?: string;
  twelthScore?: string;
  twelthYOP?: string;
  diplomaScore?: string;
  diplomaYOP?: string;
  ugScoreCGPA?: string;
  activeBacklogs?: string;
  interestedStream?: string;
  anyOnlineCourse?: string;
  aadharNumber?: string;
  panNumber?: string;
  isAccepted?: boolean;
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

interface StudentDetailsProps {
  studentId: string;
}

export default function StudentDetailsClient({ studentId }: StudentDetailsProps) {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchStudentDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          setError('Authentication required');
          setLoading(false);
          toast.error('Authentication required. Please log in.');
          return;
        }

        const loadingToast = toast.loading('Loading student details...');

        // In a real implementation, you would fetch student details by ID
        // For now, we'll simulate getting student details from the same endpoint
        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/getregistration`, { _id: studentId }, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        console.log("API Response:", response.data); // Log the full response

        if (response.data.success) {
          // Check if the response has register as an array or as a single object
          if (Array.isArray(response.data.register)) {
            // If it's an array, find the student with matching ID
            const foundStudent = response.data.register.find(
              (s: Student) => s._id === studentId
            );
            
            if (foundStudent) {
              setStudent(foundStudent);
              toast.success('Student details loaded successfully', { id: loadingToast });
            } else {
              setError('Student not found');
              toast.error('Student not found', { id: loadingToast });
            }
          } else if (response.data.register && typeof response.data.register === 'object') {
            // If register is a single object, use it directly
            setStudent(response.data.register);
            toast.success('Student details loaded successfully', { id: loadingToast });
          } else {
            setError('Invalid response format');
            toast.error('Invalid response format', { id: loadingToast });
          }
        } else {
          setError('Failed to load student data');
          toast.error('Failed to load student data', { id: loadingToast });
        }
        
        setLoading(false);
      } catch (err: unknown) {
        const error = err as ApiError;
        const errorMessage = error.response?.data?.message || 'Failed to load student data';
        setError(errorMessage);
        toast.error(errorMessage);
        setLoading(false);
        console.error('Error fetching student details:', error);
      }
    };

    fetchStudentDetails();
  }, [studentId]);

  const handleBack = () => {
    router.back();
  };

  const handleEdit = () => {
    // Navigate to the edit page with the student ID
    router.push(`/admin/dashboard/registration/edit/${studentId}`);
  };

  const handleAccept = async () => {
    setActionLoading(true);
    const loadingToast = toast.loading('Processing acceptance...');

    const token = localStorage.getItem('token');
    
    try {
      // In a real implementation, this would make an API call to accept the student
      // For demo purposes, we'll just simulate a successful response after a delay
      const response = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/admin/acceptStudents`, { _id: studentId }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("API Response:", response.data); // Log the full response

      if (response.data.success) {
        // Update the student state to reflect acceptance
        setStudent({
          ...student!,
          isAccepted: true
        });
        
        toast.success(`${student!.studentName} has been accepted successfully`, { id: loadingToast });
      }
    } catch (err: unknown) {
      const error = err as ApiError;
      toast.error(`Failed to accept student: ${error.message}`, { id: loadingToast });
    } finally {
      setActionLoading(false);
    }
  };
  
  const handleDelete = async () => {
    if (!student) return;
    
    const confirm = window.confirm(`Are you sure you want to delete ${student.studentName}'s record?`);
    
    if (!confirm) return;
    
    setActionLoading(true);
    const loadingToast = toast.loading('Processing deletion...');

    const token = localStorage.getItem('token');
    
    try {
      // In a real implementation, this would make an API call to delete the student
      // For demo purposes, we'll just simulate a successful response after a delay
      const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/admin/deleteregistration`, {data:{ _id: studentId },
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      console.log(response.data);

      if(response.data.success){
        toast.success(`${student.studentName}'s record has been deleted`, { id: loadingToast });
        // Navigate back to the students list
        setTimeout(() => {
          router.push('/admin/dashboard/registration');
        }, 1000);
      }
    } catch (err: unknown) {
      const error = err as ApiError;
      toast.error(`Failed to delete student: ${error.message}`, { id: loadingToast });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-150px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="p-6">
        <div className="bg-red-400/10 p-4 rounded-lg">
          <h2 className="text-red-400 font-medium">Error</h2>
          <p className="text-red-300">{error || 'Failed to load student details'}</p>
          <button 
            onClick={handleBack}
            className="mt-4 flex items-center text-white bg-purple-600 px-4 py-2 rounded-lg text-sm hover:bg-purple-700"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back to Students
          </button>
        </div>
      </div>
    );
  }

  // Define information sections
  const sections = [
    {
      title: "Personal Information",
      items: [
        { label: "ID", value: student._id, icon: IdentificationIcon },
        { label: "Full Name", value: student.studentName, icon: UserIcon },
        { label: "Gender", value: student.gender, icon: UserIcon },
        { label: "Date of Birth", value: student.dob, icon: CalendarIcon },
        { label: "Email", value: student.email, icon: EnvelopeIcon },
        { label: "Phone", value: student.phone, icon: PhoneIcon },
        { label: "Parent Mobile", value: student.parentMobile, icon: PhoneIcon },
        { label: "Native Location", value: student.nativeLocation, icon: MapPinIcon }
      ]
    },
    {
      title: "Academic Information",
      items: [
        { label: "Register Number", value: student.registerNumber, icon: IdentificationIcon },
        { label: "Degree", value: student.ugDegree, icon: AcademicCapIcon },
        { label: "Department", value: student.ugStream, icon: AcademicCapIcon },
        { label: "Batch", value: student.batch, icon: CalendarIcon },
        { label: "10th Score", value: student.tenthScore !== "null" ? student.tenthScore : "N/A", icon: DocumentTextIcon },
        { label: "10th Year of Passing", value: student.tenthYOP !== "null" ? student.tenthYOP : "N/A", icon: CalendarIcon },
        { label: "12th Score", value: student.twelthScore !== "null" ? student.twelthScore : "N/A", icon: DocumentTextIcon },
        { label: "12th Year of Passing", value: student.twelthYOP !== "null" ? student.twelthYOP : "N/A", icon: CalendarIcon },
        { label: "Diploma Score", value: student.diplomaScore !== "null" ? student.diplomaScore : "N/A", icon: DocumentTextIcon },
        { label: "Diploma Year of Passing", value: student.diplomaYOP !== "null" ? student.diplomaYOP : "N/A", icon: CalendarIcon },
        { label: "UG CGPA", value: student.ugScoreCGPA, icon: DocumentTextIcon },
        { label: "Active Backlogs", value: student.activeBacklogs !== "Null" ? student.activeBacklogs : "None", icon: DocumentTextIcon }
      ]
    },
    {
      title: "Additional Information",
      items: [
        { label: "Interested Stream", value: student.interestedStream, icon: DocumentTextIcon },
        { label: "Online Course", value: student.anyOnlineCourse, icon: AcademicCapIcon },
        { label: "Aadhar Number", value: student.aadharNumber, icon: IdentificationIcon },
        { label: "PAN Number", value: student.panNumber, icon: CreditCardIcon }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header with back button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={handleBack} 
            className="mr-3 p-2 rounded-full hover:bg-gray-800 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5 text-gray-400" />
          </button>
          <h1 className="text-xl font-medium text-white">Student Details</h1>
        </div>
        <div className="flex items-center gap-2">
          <button 
            className={`${student.isAccepted ? 'bg-green-700' : 'bg-green-600 hover:bg-green-700'} text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={handleAccept}
            disabled={actionLoading || student.isAccepted}
          >
            <CheckCircleIcon className="w-5 h-5" />
            {student.isAccepted ? 'Accepted' : 'Accept'}
          </button>
          <button 
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleEdit}
            disabled={actionLoading}
          >
            <PencilIcon className="w-5 h-5" />
            Edit
          </button>
          <button 
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleDelete}
            disabled={actionLoading}
          >
            <XCircleIcon className="w-5 h-5" />
            Delete
          </button>
        </div>
      </div>

      {/* Student profile card */}
      <div className="bg-gray-900/50 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="h-20 w-20 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center text-3xl font-medium">
            {student.studentName?.charAt(0) || 'S'}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">{student.studentName}</h2>
            <p className="text-gray-400 mb-2">{student.ugDegree} - {student.ugStream}</p>
            <div className="flex items-center text-sm text-gray-500">
              <IdentificationIcon className="w-4 h-4 mr-1" />
              <span>Register Number: {student.registerNumber}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Student details sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-gray-900/50 rounded-xl p-6">
            <h3 className="text-lg font-medium text-white mb-6 border-b border-gray-800 pb-2">
              {section.title}
            </h3>
            <div className="space-y-4">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="flex">
                  <div className="w-8">
                    <item.icon className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                    <p className="text-white">{item.value || 'N/A'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      
    </div>
  );
} 