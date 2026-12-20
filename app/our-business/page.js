import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { Cart, Boxes, Briefcase, Globe, Check, ArrowRight } from "@/components/Icons";

export const metadata = {
  title: "Our Business",
  description:
    "SBFOI LLC business areas: e-commerce development, wholesale product sourcing, business consulting and international business development.",
};

const areas = [
  {
    icon: Cart,
    title: "E-commerce Development",
    text: "We develop online retail opportunities, including selling through established U.S. e-commerce marketplaces and online channels.",
    points: ["Online product listings and catalog planning", "Marketplace policy awareness", "Customer-focused retail operations"],
    href: "/wholesale-ecommerce",
  },
  {
    icon: Boxes,
    title: "Wholesale Product Sourcing",
    text: "We seek to source products through legitimate wholesale relationships with manufacturers, brand owners and authorized suppliers.",
    points: ["Supplier account applications", "Documented purchasing", "Respect for brand and resale terms"],
    href: "/wholesale-ecommerce",
  },
  {
    icon: Briefcase,
    title: "Business Consulting",
    text: "We offer practical consulting to businesses that want to organize, launch or grow their operations online.",
    points: ["Online business planning", "Operational organization", "Growth and market-entry guidance"],
    href: "/business-consulting",
  },
  {
    icon: Globe,
    title: "International Business Development",
    text: "We help explore cross-border business opportunities and support communication between international and U.S. businesses.",
    points: ["Market and partner research", "Introductions and coordination", "Clear cross-border communication"],
    href: "/contact",
  },
];

export default function OurBusiness() {
  return (
    <>
      <PageHero eyebrow="Our Business" title="What SBFOI LLC does">
        Four connected areas of activity, all built around honest dealings and
        long-term relationships.
      </PageHero>

      <section className="section">
        <div className="container-x space-y-8">
          {areas.map((a) => (
            <article key={a.title} className="grid gap-6 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-royal/10 text-royal">
                  <a.icon className="h-6 w-6" />
                </div>
                <h2 className="font-serif text-2xl font-semibold">{a.title}</h2>
                <p className="mt-3 leading-relaxed text-ink/75">{a.text}</p>
                <Link href={a.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal">
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <ul className="space-y-3 rounded-xl bg-mist p-5 text-sm lg:col-span-2">
                {a.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
