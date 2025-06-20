"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PlusIcon, EllipsisHorizontalIcon } from "@heroicons/react/24/outline";

interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  year: string;
  dateAdded: string;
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
  
  // In a real application, you would fetch this data from your API
  const [students, setStudents] = useState<Student[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@example.com",
      department: "Computer Science",
      year: "3rd Year",
      dateAdded: "2023-05-15"
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane.smith@example.com",
      department: "Electrical Engineering",
      year: "2nd Year",
      dateAdded: "2023-06-20"
    },
    {
      id: "3",
      name: "Robert Johnson",
      email: "robert.j@example.com",
      department: "Mechanical Engineering",
      year: "4th Year",
      dateAdded: "2023-07-10"
    }
  ]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleFileUpload = async () => {
    if (!file) {
      toast({
        title: "Error",
        description: "Please select a file to upload",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // In a real application, you would upload the file to your API
      // const formData = new FormData();
      // formData.append("file", file);
      // const response = await fetch("/api/students/upload", {
      //   method: "POST",
      //   body: formData,
      // });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Success",
        description: "Students uploaded successfully",
      });
      
      // Simulate adding new students from the Excel file
      const newStudents = [
        {
          id: (students.length + 1).toString(),
          name: "Excel Student 1",
          email: "excel1@example.com",
          department: "Data Science",
          year: "1st Year",
          dateAdded: new Date().toISOString().split("T")[0]
        },
        {
          id: (students.length + 2).toString(),
          name: "Excel Student 2",
          email: "excel2@example.com",
          department: "Information Technology",
          year: "2nd Year",
          dateAdded: new Date().toISOString().split("T")[0]
        }
      ];
      
      setStudents([...students, ...newStudents]);
      setFile(null);
      setDialogOpen(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload students",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !name || !department || !year) {
      toast({
        title: "Error",
        description: "Please fill all fields",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // In a real application, you would send this data to your API
      // const response = await fetch("/api/students", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({ email, password, name, department, year }),
      // });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newStudent = {
        id: (students.length + 1).toString(),
        name,
        email,
        department,
        year,
        dateAdded: new Date().toISOString().split("T")[0]
      };
      
      setStudents([...students, newStudent]);
      
      // Reset form
      setEmail("");
      setPassword("");
      setName("");
      setDepartment("");
      setYear("");
      
      toast({
        title: "Success",
        description: "Student added successfully",
      });
      
      setDialogOpen(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add student",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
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
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
              <DialogDescription>
                Add a new student manually or upload a list of students via Excel
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="manual" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="manual">Add Manually</TabsTrigger>
                <TabsTrigger value="excel">Upload Excel</TabsTrigger>
              </TabsList>
              
              <TabsContent value="manual">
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
              
              <TabsContent value="excel">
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
                      <p className="text-sm text-gray-500">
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
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id} className="border-gray-800/50 hover:bg-gray-800/50">
                    <TableCell className="font-medium text-white">{student.name}</TableCell>
                    <TableCell className="text-gray-300">{student.email}</TableCell>
                    <TableCell className="text-gray-300">{student.department}</TableCell>
                    <TableCell className="text-gray-300">{student.year}</TableCell>
                    <TableCell className="text-gray-300">{student.dateAdded}</TableCell>
                  </TableRow>
                ))}
                {students.length === 0 && (
                  <TableRow className="border-gray-800/50">
                    <TableCell colSpan={5} className="text-center text-gray-400">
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
    </div>
  );
} 