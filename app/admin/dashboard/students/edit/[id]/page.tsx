import StudentEditClient from './student-edit-client';

export default function StudentEditPage({ params }: { params: { id: string } }) {
  return <StudentEditClient studentId={params.id} />;
}
