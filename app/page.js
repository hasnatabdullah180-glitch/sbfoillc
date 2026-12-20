import Link from "next/link";
import CTA from "@/components/CTA";
import FeatureCard from "@/components/FeatureCard";
import Illustration from "@/components/Illustration";
import {
  ArrowRight,
  Cart,
  Boxes,
  Briefcase,
  Globe,
  Handshake,
  Shield,
  Eye,
  Clock,
  Check,
} from "@/components/Icons";

export const metadata = {
  title: "SBFOI LLC | E-commerce, Wholesale & Business Consulting",
  description:
    "SBFOI LLC is a New Mexico limited liability company focused on e-commerce development, wholesale product sourcing, business consulting and international business development.",
};

const areas = [
  {
    icon: Cart,
    title: "E-commerce Development",
    text: "Building and managing online retail opportunities across established U.S. marketplaces and direct sales channels.",
  },
  {
    icon: Boxes,
    title: "Wholesale Product Sourcing",
    text: "Sourcing products through legitimate supplier relationships, with a focus on transparency and documentation.",
  },
  {
    icon: Briefcase,
    title: "Business Consulting",
    text: "Practical guidance on online business setup, operations and growth planning for small and growing businesses.",
  },
  {
    icon: Globe,
    title: "International Business Development",
    text: "Helping connect businesses across borders through research, introductions and clear communication.",
  },
];

const why = [
  { icon: Shield, title: "Registered U.S. Company", text: "A New Mexico LLC operating with proper business registration." },
  { icon: Eye, title: "Transparency", text: "Clear communication and honest representation of what we do." },
  { icon: Handshake, title: "Long-Term Relationships", text: "We value dependable partnerships over one-time transactions." },
  { icon: Clock, title: "Responsive Communication", text: "Professional, timely replies to supplier and partner inquiries." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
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
        <div className="container-x relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div className="animate-fadeUp">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              SBFOI LLC · New Mexico, USA
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-[1.1] !text-white sm:text-5xl lg:text-6xl">
              Building Opportunities. Connecting Businesses. Growing Globally.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              SBFOI LLC is a U.S. limited liability company engaged in
              e-commerce development, wholesale product sourcing, business
              consulting and international business development.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/our-business" className="btn-primary">
                Explore Our Business <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Our Team
              </Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <Illustration variant="network" className="w-full rounded-2xl shadow-2xl ring-1 ring-white/10" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">About the Company</p>
            <h2 className="h2">A business built on clarity and trust</h2>
            <p className="lead">
              SBFOI LLC was formed in New Mexico in November 2026. We focus on
              e-commerce development, wholesale trade, business consulting and
              international business development, with an emphasis on honest
              communication and long-term business relationships.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink/80">
              {[
                "Registered New Mexico limited liability company",
                "Focused on the United States market",
                "Open to supplier and wholesale partnership inquiries",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-outline mt-8">
              Learn More About Us
            </Link>
          </div>
          <Illustration variant="growth" className="w-full rounded-2xl shadow-card" />
        </div>
      </section>

      {/* Business Areas */}
      <section className="section bg-mist">
        <div className="container-x">
          <p className="eyebrow">Our Business Areas</p>
          <h2 className="h2 max-w-2xl">Four focused areas of business activity</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <FeatureCard key={a.title} icon={a.icon} title={a.title}>
                {a.text}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale & Ecommerce */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Wholesale &amp; E-commerce</p>
            <h2 className="h2">Sourcing and selling with integrity</h2>
            <p className="lead">
              We are interested in building working relationships with
              manufacturers, brand owners and authorized wholesale suppliers.
              We aim to follow each supplier’s terms and to source products
              only through legitimate, documented channels.
            </p>
            <Link href="/wholesale-ecommerce" className="btn-primary mt-8">
              Wholesale &amp; E-commerce <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Supplier Partnerships", "Open to wholesale account applications and supplier introductions."],
              ["Online Retail", "Developing online selling opportunities through established channels."],
              ["Compliance Minded", "Respecting brand policies, marketplace rules and applicable laws."],
              ["Clear Documentation", "Business registration details available for verification."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-navy/10 bg-white p-5 shadow-card">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm text-ink/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting + International */}
      <section className="section bg-mist">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div className="card !p-8">
            <Briefcase className="h-8 w-8 text-royal" />
            <h2 className="mt-4 font-serif text-2xl font-semibold">Business Consulting</h2>
            <p className="mt-3 text-ink/75">
              Practical, plain-language consulting for businesses planning an
              online presence, organizing operations or evaluating new market
              opportunities.
            </p>
            <Link href="/business-consulting" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal">
              Explore consulting <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="card !p-8">
            <Globe className="h-8 w-8 text-royal" />
            <h2 className="mt-4 font-serif text-2xl font-semibold">International Business Development</h2>
            <p className="mt-3 text-ink/75">
              We help businesses explore cross-border opportunities, from
              market research to connecting with potential partners, with
              attention to clear and respectful communication.
            </p>
            <Link href="/our-business" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal">
              See our business areas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section">
        <div className="container-x">
          <p className="eyebrow">Why Work With Us</p>
          <h2 className="h2 max-w-2xl">Professional, transparent and dependable</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <FeatureCard key={w.title} icon={w.icon} title={w.title}>
                {w.text}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
