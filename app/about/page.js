import PageHero from "@/components/PageHero";
import FeatureCard from "@/components/FeatureCard";
import CTA from "@/components/CTA";
import { Shield, Eye, Handshake, Compass, Building } from "@/components/Icons";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "About Us",
  description:
    "Learn about SBFOI LLC, a New Mexico limited liability company focused on e-commerce, wholesale trade, business consulting and international business development.",
};

const facts = [
  ["Legal Name", SITE.name],
  ["Business Type", "Single-Member Limited Liability Company"],
  ["State of Formation", SITE.state],
  ["Formation Date", SITE.formed],
  ["New Mexico Entity ID", SITE.entityId],
  ["Owner", SITE.owner],
  ["Primary Market", "United States"],
  ["Contact Email", SITE.email],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="A young company with a clear focus">
        SBFOI LLC is a New Mexico limited liability company built to develop
        e-commerce, wholesale and consulting opportunities.
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="eyebrow">Who We Are</p>
            <h2 className="h2">Our company</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-ink/80">
              <p>
                SBFOI LLC was formed in {SITE.formed} under the laws of the
                State of New Mexico. The company is owned and led by{" "}
                {SITE.owner}, and is focused on e-commerce development,
                wholesale product sourcing, online retail opportunities,
                business consulting and international business development.
              </p>
              <p>
                We are a new company, and we are open about that. Our approach
                is to build carefully: to work with legitimate suppliers, to
                follow marketplace and brand policies, and to communicate
                clearly with every partner.
              </p>
              <p>
                We do not claim to be a manufacturer or an authorized
                distributor of any specific brand unless that status has been
                formally granted in writing by the brand owner.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-2" aria-label="Company details">
            <div className="rounded-xl border border-navy/10 bg-mist p-6">
              <div className="mb-4 flex items-center gap-3">
                <Building className="h-6 w-6 text-royal" />
                <h2 className="font-serif text-xl font-semibold">Company Details</h2>
              </div>
              <dl className="divide-y divide-navy/10 text-sm">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="text-ink/60">{k}</dt>
                    <dd className="font-medium sm:text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <p className="eyebrow">Mission &amp; Values</p>
          <h2 className="h2 max-w-2xl">How we intend to do business</h2>
          <p className="lead">
            Our mission is to build opportunities and connect businesses
            through honest, well-documented and professional collaboration.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={Eye} title="Transparency">
              We state clearly who we are and what we do.
            </FeatureCard>
            <FeatureCard icon={Shield} title="Integrity">
              We follow supplier terms, marketplace rules and applicable law.
            </FeatureCard>
            <FeatureCard icon={Handshake} title="Partnership">
              We aim for long-term relationships built on trust.
            </FeatureCard>
            <FeatureCard icon={Compass} title="Growth">
              We grow deliberately, one reliable relationship at a time.
            </FeatureCard>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
