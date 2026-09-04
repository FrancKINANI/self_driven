import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center text-white">
      <p className="fade-in-up mb-4 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
        page not found
      </p>
      <h1 className="fade-in-up text-gradient text-7xl md:text-8xl font-extrabold tracking-tight" style={{ animationDelay: '80ms' }}>
        404
      </h1>
      <h2 className="fade-in-up mt-6 text-2xl md:text-3xl font-bold" style={{ animationDelay: '160ms' }}>
        This page wandered off.
      </h2>
      <p className="fade-in-up mt-4 max-w-md text-lg text-gray-400" style={{ animationDelay: '240ms' }}>
        The page you&apos;re looking for doesn&apos;t exist or has moved — but the projects and the
        code are still right here.
      </p>
      <Link
        href="/"
        className="btn-glow fade-in-up mt-10 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 cursor-pointer"
        style={{ animationDelay: '320ms' }}
      >
        <i className="ri-arrow-left-line"></i>
        Back to Home
      </Link>
    </div>
  );
}
