import { useParams } from 'react-router-dom';

export default function EditTripPage() {
  const { id } = useParams();

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-editorial text-3xl font-semibold">Edit Journey: {id}</h1>
    </main>
  );
}
