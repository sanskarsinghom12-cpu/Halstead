import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container max-w-content py-32 text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="font-display text-display-2 mb-6">This page walked off the rack.</h1>
      <p className="text-stone2 mb-10">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="btn-primary">
        Back To Home
      </Link>
    </div>
  );
}
