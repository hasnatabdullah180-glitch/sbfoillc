import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Mail, Building, Clock } from "@/components/Icons";
import { SITE, mailto } from "@/lib/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact SBFOI LLC for wholesale inquiries, supplier partnerships, business consulting and general business questions.",
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in touch with our team">
        Supplier, wholesale and consulting inquiries are welcome.
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2">
            <div className="card !p-6">
              <Mail className="h-6 w-6 text-royal" />
              <h2 className="mt-3 text-lg font-semibold">Email</h2>
              <a href={mailto()} className="mt-1 block break-all text-royal hover:underline">
                {SITE.email}
              </a>
            </div>
            <div className="card !p-6">
              <Building className="h-6 w-6 text-royal" />
              <h2 className="mt-3 text-lg font-semibold">Company</h2>
              <p className="mt-1 text-sm text-ink/75">
                {SITE.name}
                <br />
                Registered in {SITE.state}
                <br />
                Entity ID: {SITE.entityId}
              </p>
            </div>
            <div className="card !p-6">
              <Clock className="h-6 w-6 text-royal" />
              <h2 className="mt-3 text-lg font-semibold">Response</h2>
              <p className="mt-1 text-sm text-ink/75">
                We aim to reply to business inquiries promptly by email.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-serif text-2xl font-semibold">Send an inquiry</h2>
              <p className="mt-2 text-sm text-ink/70">
                Completing this form opens your email app with your message
                pre-filled, addressed to {SITE.email}.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
