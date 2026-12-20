import Link from "next/link";
import { ArrowRight } from "./Icons";
import { mailto } from "@/lib/site";

export default function CTA({
  title = "Let’s talk about your business needs",
  text = "Whether you are a supplier, a wholesale partner or a business looking for consulting support, we would be glad to hear from you.",
}) {
  return (
    <section className="bg-mist">
      <div className="container-x section">
        <div className="rounded-2xl bg-navy px-6 py-12 text-center sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-semibold !text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/75">{text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Contact Our Team <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={mailto("Business Inquiry")} className="btn-secondary">
              Email Us Directly
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
