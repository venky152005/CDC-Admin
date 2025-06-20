import { Metadata } from "next";
import StudentsClientComponent from "./students-client";

export const metadata: Metadata = {
  title: "Students Management",
  description: "Manage and view all students",
};

export default function StudentsPage() {
  return (
    <div>
      <StudentsClientComponent />
    </div>
  );
}
