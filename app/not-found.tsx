import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#0b0b0b] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Space+Grotesk:wght@400;500;600&display=swap');
      `}</style>

      <div className="absolute inset-0 bg-linear-to-b from-[#0b0b0b] via-[#120c07] to-[#0b0b0b]" />
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#ff9b42]/15 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#e8651a]/10 blur-3xl" />

      <section className="relative z-10 mx-auto flex min-h-screen max-w-350 flex-col items-center justify-center px-6 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.32em] text-white/60" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Page not found
        </p>

        <h1
          className="mt-6 text-[clamp(64px,12vw,160px)] leading-none"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          404
        </h1>

        <p
          className="mt-6 max-w-2xl text-base sm:text-lg text-white/80"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          The roof you&apos;re looking for isn&apos;t here. Let&apos;s get you back to a safe
          place with the full Roofline experience.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-white/20"
          >
            Back Home
          </Link>
          <Link
            href="/"
            className="rounded-full border border-white/10 bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
          >
            View Services
          </Link>
        </div>

        <div className="mt-10 flex items-center gap-4 text-xs text-white/50" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          <span className="h-px w-12 bg-white/20" />
          <span>Roofline Roofing</span>
          <span className="h-px w-12 bg-white/20" />
        </div>
      </section>
    </main>
  );
}
