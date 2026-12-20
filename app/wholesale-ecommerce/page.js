import Link from "next/link";
import PageHero from "@/components/PageHero";
import FeatureCard from "@/components/FeatureCard";
import CTA from "@/components/CTA";
import { Handshake, Boxes, Cart, Shield, FileText, Check, ArrowRight } from "@/components/Icons";
import { mailto } from "@/lib/site";

export const metadata = {
  title: "Wholesale & E-commerce",
  description:
    "SBFOI LLC welcomes wholesale inquiries and supplier partnerships, and develops online retail opportunities through legitimate, documented sourcing.",
};

const steps = [
  ["Introduce", "Send us a short introduction and your product or service overview."],
  ["Review", "We review fit, terms, pricing structure and resale requirements."],
  ["Verify", "We can share our business registration details for account verification."],
  ["Begin", "If both sides agree, we set up a documented working relationship."],
];

export default function Wholesale() {
  return (
    <>
      <PageHero eyebrow="Wholesale & E-commerce" title="Supplier partnerships and online retail">
        We welcome inquiries from manufacturers, brand owners and authorized
        wholesale suppliers.
      </PageHero>

      <section className="section">
        <div className="container-x">
          <p className="eyebrow">Our Approach</p>
          <h2 className="h2 max-w-2xl">Legitimate sourcing, clearly documented</h2>
          <p className="lead">
            SBFOI LLC develops online retail opportunities and seeks wholesale
            product sourcing relationships. We aim to purchase from legitimate
            suppliers, to keep clear records, and to respect brand and
            marketplace policies.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={Handshake} title="Supplier Partnerships">
              Open to wholesale account applications and long-term supply agreements.
            </FeatureCard>
            <FeatureCard icon={Boxes} title="Product Sourcing">
              Sourcing through manufacturers, distributors and authorized wholesalers.
            </FeatureCard>
            <FeatureCard icon={Cart} title="Online Retail">
              Developing selling opportunities through established online channels.
            </FeatureCard>
            <FeatureCard icon={Shield} title="Compliance">
              Following supplier terms, marketplace rules and applicable laws.
            </FeatureCard>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">For Suppliers</p>
            <h2 className="h2">Wholesale inquiries &amp; partnerships</h2>
            <p className="lead">
              If you are a supplier looking for a professional, communicative
              partner, we would like to hear from you. Please include your
              company name, product categories, minimum order requirements and
              account application process.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Wholesale account applications welcomed",
                "Registration details available on request",
                "We follow minimum advertised price and resale policies",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-royal" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={mailto("Wholesale / Supplier Inquiry")} className="btn-primary">
                Send a Wholesale Inquiry
              </a>
              <Link href="/contact" className="btn-outline">
                Contact Page <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <ol className="space-y-4" aria-label="How a supplier relationship works">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-xl border border-navy/10 bg-white p-5 shadow-card">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-ink/70">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="flex gap-4 rounded-xl border border-royal/20 bg-royal/5 p-6">
            <FileText className="h-6 w-6 shrink-0 text-royal" />
            <p className="text-sm leading-relaxed text-ink/80">
              <strong>Please note:</strong> SBFOI LLC is not a manufacturer and
              does not claim to be an authorized distributor of any specific
              brand unless that status is formally granted in writing by the
              brand owner.
            </p>
          </div>
        </div>
      </section>

      <CTA title="Interested in working together?" />
    </>
  );
}
