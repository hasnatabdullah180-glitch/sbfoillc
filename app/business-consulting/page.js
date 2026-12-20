import PageHero from "@/components/PageHero";
import FeatureCard from "@/components/FeatureCard";
import CTA from "@/components/CTA";
import { Compass, Chart, Search, Briefcase, Globe, Handshake } from "@/components/Icons";

export const metadata = {
  title: "Business Consulting",
  description:
    "Practical business consulting from SBFOI LLC: online business planning, operations, market research and international business development support.",
};

const services = [
  [Compass, "Online Business Planning", "Structuring an online business, from product focus and channel choice to a practical launch plan."],
  [Briefcase, "Operations Guidance", "Organizing day-to-day processes such as supplier communication, listings and order workflows."],
  [Search, "Market Research", "Researching product categories, competitors and market opportunities to support better decisions."],
  [Chart, "Growth Planning", "Setting realistic goals and next steps for businesses ready to expand."],
  [Globe, "International Development", "Supporting businesses that want to explore U.S. or cross-border opportunities."],
  [Handshake, "Partner Introductions", "Helping businesses communicate clearly with potential suppliers and partners."],
];

export default function Consulting() {
  return (
    <>
      <PageHero eyebrow="Business Consulting" title="Practical guidance for growing businesses">
        Plain-language consulting for businesses building an online presence or
        exploring new markets.
      </PageHero>

      <section className="section">
        <div className="container-x">
          <p className="eyebrow">Services</p>
          <h2 className="h2 max-w-2xl">How we can help</h2>
          <p className="lead">
            Our consulting is advisory and practical. We do not make guarantees
            about sales, revenue or business results; we help you plan and act
            with better information.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([Icon, t, d]) => (
              <FeatureCard key={t} icon={Icon} title={t}>
                {d}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <p className="eyebrow">Our Process</p>
          <h2 className="h2">A simple, transparent engagement</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["1. Discuss", "We learn about your business, goals and current situation."],
              ["2. Plan", "We outline scope, deliverables and timing in writing."],
              ["3. Support", "We provide guidance and follow-up as agreed."],
            ].map(([t, d]) => (
              <li key={t} className="card">
                <h3 className="font-serif text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-ink/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTA title="Discuss your project" text="Tell us a little about your business and what you would like to achieve." />
    </>
  );
}
