import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-brand-background">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary font-serif">404</h1>
        <h2 className="mt-4 text-4xl font-bold font-serif">Page Not Found</h2>
        <p className="mt-2 text-lg text-secondary">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="mt-8 inline-block btn-primary">
          Go back to Home
        </Link>
      </div>
    </div>
  );
}
