import StudentDetailsClient from './student-details-client';

export default function StudentDetailsPage({ params }: { params: { id: string } }) {
  return <StudentDetailsClient studentId={params.id} />;
} 