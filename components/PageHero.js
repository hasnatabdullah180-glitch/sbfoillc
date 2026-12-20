export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />
      <div className="container-x relative py-16 sm:py-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl animate-fadeUp font-serif text-4xl font-semibold leading-tight !text-white sm:text-5xl">
          {title}
        </h1>
        {children && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
