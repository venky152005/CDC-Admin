"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import toast, { Toaster } from "react-hot-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PlusIcon, EllipsisHorizontalIcon, TrashIcon } from "@heroicons/react/24/outline";
import axios from "axios";

interface Student {
  _id: string;
  name: string;
  email: string;
  department: string;
  year: string;
  createdAt: string;
}

export default function StudentsClient() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(()=>{
    const fetchStudents = async ()=>{
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/getstudents`,{
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true, 
        });   
        setStudents(response.data.students);
      } catch {
        toast.error("Failed to fetch students");
      }
    };
    fetchStudents();
  },[]);

  // Filter students based on search term
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleFileUpload = async () => {
    if (!file) {
      toast.error("Please select a file to upload");
      return;
    }

    setIsLoading(true);
    
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/addstudents`, formData,{
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      if(response.data.success){
        toast.success(response.data.message);
      }
      else{
        toast.error(response.data.message);
      }
      
      setFile(null);
      setDialogOpen(false);
    } catch {
      toast.error("Failed to upload students");
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !name || !department || !year) {
      toast.error("Please fill all fields");
      return;
    }

    setIsLoading(true);
    
    try {
        const response = await axios.post("http://localhost:8000/admin/addstudentmanually", {name, department, year, email, password},{
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        });

        if(response.data.success){
          toast.success(response.data.message);

          setEmail("");
          setPassword("");
          setName("");
          setDepartment("");
          setYear("");
          
          setDialogOpen(false);
        }
        else{   
          toast.error(response.data.message);
        }
    } catch {
      toast.error("Failed to add student");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteClick = (student: Student) => {
    setStudentToDelete(student);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!studentToDelete) return;
    
    setIsLoading(true);

    console.log("Deleting student:", studentToDelete._id);
    
    try {
      const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/admin/deletestudent`, { 
        data:{_id: studentToDelete._id},
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
      );
      
      if (response.data.success) {
        toast.success("Student deleted successfully");
        // Remove the student from the local state
        setStudents(students.filter(s => s._id !== studentToDelete._id));
      } else {
        toast.error(response.data.message || "Failed to delete student");
      }
    } catch (error) {
      toast.error("Failed to delete student");
      console.error(error);
    } finally {
      setIsLoading(false);
      setDeleteDialogOpen(false);
      setStudentToDelete(null);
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
          <h1 className="text-xl font-medium text-white">Students Management</h1>
          <p className="text-sm text-gray-400">Manage and view all students in the system</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 text-white hover:bg-purple-700">
              <PlusIcon className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] bg-gray-900 border-gray-800 text-white">
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
              <DialogDescription className="text-gray-300">
                Add a new student manually or upload a list of students via Excel
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="manual" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4 bg-gray-800 text-white">
                <TabsTrigger value="manual" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Add Manually</TabsTrigger>
                <TabsTrigger value="excel" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Upload Excel</TabsTrigger>
              </TabsList>
              
              <TabsContent value="manual" className="text-gray-100">
                <form onSubmit={handleManualAdd} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-300">Full Name</Label>
                      <Input 
                        id="name" 
                        placeholder="John Doe" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-gray-800 border-gray-700 text-gray-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="john@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-gray-800 border-gray-700 text-gray-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-gray-300">Password</Label>
                      <Input 
                        id="password" 
                        type="password" 
                        placeholder="••••••••" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-gray-800 border-gray-700 text-gray-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department" className="text-gray-300">Department</Label>
                      <Input 
                        id="department" 
                        placeholder="Computer Science" 
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="bg-gray-800 border-gray-700 text-gray-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="year" className="text-gray-300">Year</Label>
                      <Input 
                        id="year" 
                        placeholder="1st Year" 
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="bg-gray-800 border-gray-700 text-gray-200"
                      />
                    </div>
                  </div>
                  <DialogFooter className="mt-6">
                    <Button type="submit" disabled={isLoading} className="bg-purple-600 hover:bg-purple-700">
                      {isLoading ? "Adding..." : "Add Student"}
                    </Button>
                  </DialogFooter>
                </form>
              </TabsContent>
              
              <TabsContent value="excel" className="text-gray-100">
                <div className="space-y-4">
                  <div className="grid w-full items-center gap-4">
                    <div className="flex flex-col space-y-2">
                      <Label htmlFor="excel-file" className="text-gray-300">Excel File</Label>
                      <Input 
                        id="excel-file" 
                        type="file" 
                        accept=".xlsx, .xls" 
                        onChange={handleFileChange}
                        className="bg-gray-800 border-gray-700 text-gray-200"
                      />
                      <p className="text-sm text-gray-300">
                        File must be in .xlsx or .xls format
                      </p>
                    </div>
                  </div>
                  <DialogFooter className="mt-6">
                    <Button onClick={handleFileUpload} disabled={isLoading || !file} className="bg-purple-600 hover:bg-purple-700">
                      {isLoading ? "Uploading..." : "Upload Students"}
                    </Button>
                  </DialogFooter>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {/* Students Table */}
      <div className="bg-gray-900/50 rounded-xl border border-gray-800/50">
        <div className="flex items-center justify-between p-4 border-b border-gray-800/50">
          <h2 className="text-base font-medium text-white">Student List</h2>
          <div className="flex items-center gap-2">
            <Input 
              placeholder="Search students..." 
              className="w-[240px] bg-gray-800/80 border-gray-700 text-gray-300 h-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="text-gray-500">
              <EllipsisHorizontalIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-4">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-gray-800/50 hover:bg-gray-800/50">
                  <TableHead className="text-gray-400">Name</TableHead>
                  <TableHead className="text-gray-400">Email</TableHead>
                  <TableHead className="text-gray-400">Department</TableHead>
                  <TableHead className="text-gray-400">Year</TableHead>
                  <TableHead className="text-gray-400">Date Added</TableHead>
                  <TableHead className="text-gray-400">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student._id} className="border-gray-800/50 hover:bg-gray-800/50">
                    <TableCell className="font-medium text-white">{student.name}</TableCell>
                    <TableCell className="text-gray-300">{student.email}</TableCell>
                    <TableCell className="text-gray-300">{student.department}</TableCell>
                    <TableCell className="text-gray-300">{student.year}</TableCell>
                    <TableCell className="text-gray-300">{new Date(student.createdAt).toLocaleString()}</TableCell>
                    <TableCell className="text-gray-300">
                      <div className="flex items-center gap-2">
                        <button 
                          className="text-gray-500 hover:text-red-500"
                          onClick={() => handleDeleteClick(student)}
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredStudents.length === 0 && (
                  <TableRow key="no-students-row" className="border-gray-800/50">
                    <TableCell colSpan={6} className="text-center text-gray-400">
                      No students found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              <TableCaption className="text-gray-500">
                A list of all students in the system.
              </TableCaption>
            </Table>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription className="text-gray-300">
              Are you sure you want to delete {studentToDelete?.name}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6">
            <Button 
              variant="outline" 
              onClick={() => setDeleteDialogOpen(false)}
              className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleDeleteConfirm} 
              disabled={isLoading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isLoading ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
} 