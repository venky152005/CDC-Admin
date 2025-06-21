'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { 
  ArrowLeftIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

interface StudentEditProps {
  studentId: string;
}

// Define proper types for student data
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

// Define form field type
interface FormField {
  label: string;
  name: string;
  value: string | undefined | "";
  type?: string;
}

// Define form group type
interface FormGroup {
  title: string;
  fields: FormField[];
}

export default function StudentEditClient({ studentId }: StudentEditProps) {
  const [student, setStudent] = useState<Student>({_id: studentId});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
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

        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/getregistration`, { _id: studentId }, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStudent({
      ...student,
      [name]: value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const loadingToast = toast.loading('Saving changes...');

    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        toast.error('Authentication required. Please log in.', { id: loadingToast });
        setSaving(false);
        return;
      }

      // Make API call to update student data
      const response = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/admin/updateregistration`, 
        { ...student },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        toast.success('Student updated successfully', { id: loadingToast });
        // Navigate back to student details page
        setTimeout(() => {
          router.push(`/admin/dashboard/registration/${studentId}`);
        }, 1000);
      } else {
        toast.error('Failed to update student', { id: loadingToast });
      }
    } catch (err: unknown) {
      const error = err as ApiError;
      const errorMessage = error.response?.data?.message || 'Failed to update student';
      toast.error(errorMessage, { id: loadingToast });
    } finally {
      setSaving(false);
    }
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
          <button 
            onClick={handleBack}
            className="mt-4 flex items-center text-white bg-purple-600 px-4 py-2 rounded-lg text-sm hover:bg-purple-700"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back
          </button>
        </div>
      </div>
    );
  }

  // Create form field groups based on the sections from the details page
  const formGroups: FormGroup[] = [
    {
      title: "Personal Information",
      fields: [
        { label: "Full Name", name: "studentName", value: student.studentName || "" },
        { label: "Gender", name: "gender", value: student.gender || "" },
        { label: "Date of Birth", name: "dob", value: student.dob || "", type: "date" },
        { label: "Email", name: "email", value: student.email || "", type: "email" },
        { label: "Phone", name: "phone", value: student.phone || "" },
        { label: "Parent Mobile", name: "parentMobile", value: student.parentMobile || "" },
        { label: "Native Location", name: "nativeLocation", value: student.nativeLocation || "" }
      ]
    },
    {
      title: "Academic Information",
      fields: [
        { label: "Register Number", name: "registerNumber", value: student.registerNumber || "" },
        { label: "Degree", name: "ugDegree", value: student.ugDegree || "" },
        { label: "Department", name: "ugStream", value: student.ugStream || "" },
        { label: "Batch", name: "batch", value: student.batch || "" },
        { label: "10th Score", name: "tenthScore", value: student.tenthScore !== "null" ? student.tenthScore : "" },
        { label: "10th Year of Passing", name: "tenthYOP", value: student.tenthYOP !== "null" ? student.tenthYOP : "" },
        { label: "12th Score", name: "twelthScore", value: student.twelthScore !== "null" ? student.twelthScore : "" },
        { label: "12th Year of Passing", name: "twelthYOP", value: student.twelthYOP !== "null" ? student.twelthYOP : "" },
        { label: "Diploma Score", name: "diplomaScore", value: student.diplomaScore !== "null" ? student.diplomaScore : "" },
        { label: "Diploma Year of Passing", name: "diplomaYOP", value: student.diplomaYOP !== "null" ? student.diplomaYOP : "" },
        { label: "UG CGPA", name: "ugScoreCGPA", value: student.ugScoreCGPA || "" },
        { label: "Active Backlogs", name: "activeBacklogs", value: student.activeBacklogs !== "Null" ? student.activeBacklogs : "" }
      ]
    },
    {
      title: "Additional Information",
      fields: [
        { label: "Interested Stream", name: "interestedStream", value: student.interestedStream || "" },
        { label: "Online Course", name: "anyOnlineCourse", value: student.anyOnlineCourse || "" },
        { label: "Aadhar Number", name: "aadharNumber", value: student.aadharNumber || "" },
        { label: "PAN Number", name: "panNumber", value: student.panNumber || "" }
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
          <h1 className="text-xl font-medium text-white">Edit Student</h1>
        </div>
      </div>

      {/* Student edit form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {formGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="bg-gray-900/50 rounded-xl p-6">
            <h3 className="text-lg font-medium text-white mb-6 border-b border-gray-800 pb-2">
              {group.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {group.fields.map((field, fieldIndex) => (
                <div key={fieldIndex} className="flex flex-col">
                  <label htmlFor={field.name} className="text-sm text-gray-500 mb-1">
                    {field.label}
                  </label>
                                    <input
                    type={(field as FormField).type || "text"}
                    id={field.name}
                    name={field.name}
                    value={field.value}
                    onChange={handleChange}
                    className="bg-gray-800 text-white border border-gray-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Submit button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={saving}
          >
            <CheckIcon className="w-5 h-5" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
} 