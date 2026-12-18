import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="font-display text-7xl font-bold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">This lane is empty</h1>
      <p className="mt-2 text-muted">The page you are looking for does not exist.</p>
      <Link href="/" className="mt-8 inline-block rounded-full border border-line px-5 py-2.5 text-sm hover:bg-white/5">
        Back to base
      </Link>
    </div>
  );
}
