import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="relative min-h-[85svh] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      <span className="pointer-events-none select-none font-serif text-[32vw] leading-none font-light text-[#F5F2EB]/[0.04] absolute">
        404
      </span>
      <div className="relative z-10">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A87C]">404 · NOT FOUND</p>
        <h1 className="mt-5 font-serif text-4xl sm:text-6xl font-light text-[#F5F2EB]">
          This table isn’t set yet.
        </h1>
        <p className="mt-4 text-sm text-[#9C968D]">
          The page you are looking for may have moved or no longer exists.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block border border-[#C6A87C] px-8 py-3.5 text-[11px] uppercase tracking-[0.24em] text-[#F5F2EB] hover:bg-[#C6A87C] hover:text-[#0B0B0C] transition-colors"
        >
          Return to Verre →
        </Link>
      </div>
    </section>
  );
}
