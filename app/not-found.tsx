import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-start justify-center">
      <p className="text-sm text-muted">404</p>
      <h1 className="mt-2 text-2xl font-medium tracking-tight">This page doesn’t exist.</h1>
      <Link href="/" className="mt-6 text-sm underline underline-offset-4 hover:text-accent">
        Back to all videos
      </Link>
    </div>
  );
}
