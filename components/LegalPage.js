import PageHero from "./PageHero";

export default function LegalPage({ title, updated, intro, sections }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title}>
        Last updated: {updated}
      </PageHero>
      <section className="section">
        <div className="container-x max-w-3xl">
          <p className="leading-relaxed text-ink/80">{intro}</p>
          <div className="mt-10 space-y-9">
            {sections.map((s, i) => (
              <section key={s.h}>
                <h2 className="font-serif text-2xl font-semibold">
                  {i + 1}. {s.h}
                </h2>
                {s.p.map((para, j) => (
                  <p key={j} className="mt-3 leading-relaxed text-ink/80">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
