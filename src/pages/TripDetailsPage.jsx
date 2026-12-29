import { useParams } from 'react-router-dom';

export default function TripDetailsPage() {
  const { id } = useParams();

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-editorial text-3xl font-semibold">Trip Story: {id}</h1>
    </main>
  );
}
