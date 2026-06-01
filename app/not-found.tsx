import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center text-center">
      <span className="label">Error 404</span>
      <h1 className="mt-4 font-display text-display font-semibold tracking-tight">
        Lost<span className="text-accent">.</span>
      </h1>
      <p className="mt-4 max-w-sm text-muted">
        This page doesn&apos;t exist, or it moved and didn&apos;t leave a note.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs uppercase tracking-[0.1em] text-black transition-opacity hover:opacity-90"
      >
        Back home
      </Link>
    </div>
  );
}
