import StudentEditClient from './student-edit-client';

interface PageProps {
  params: {
    id: string;
  };
}

export default function StudentEditPage({ params }: PageProps) {
  return <StudentEditClient studentId={params.id} />;
}
