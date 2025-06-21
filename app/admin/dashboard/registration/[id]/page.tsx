import StudentDetailsClient from './student-details-client';

interface PageProps {
  params: {
    id: string;
  };
}

export default function StudentDetailsPage({ params }: PageProps) {
  return <StudentDetailsClient studentId={params.id} />;
} 