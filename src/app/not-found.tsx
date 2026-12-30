import Link from "next/link";

export default function NotFound() {
  return (
    <div className="deck">
      <div className="wrap grid min-h-[60svh] content-center justify-items-start gap-5 py-20">
        <p className="display m-0 text-[clamp(7rem,30vw,18rem)] text-[var(--accent)]">404</p>
        <h1 className="m-0 text-3xl font-bold">This route does not resolve.</h1>
        <Link href="/" className="btn btn-accent">Back to home</Link>
      </div>
    </div>
  );
}
