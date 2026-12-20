import Link from "next/link";
import Logo from "./Logo";
import { NAV, LEGAL, SITE, mailto } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="inline-block rounded-lg bg-white px-4 py-3">
            <Logo className="h-9 w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            {SITE.name} is a New Mexico limited liability company focused on
            e-commerce, wholesale trade, business consulting and international
            business development.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest !text-white/90">
            Company
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest !text-white/90">
            Contact &amp; Legal
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <a href={mailto()} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>Registered in {SITE.state}</li>
            <li>New Mexico Entity ID: {SITE.entityId}</li>
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Single-member LLC · Formed {SITE.formed}</p>
        </div>
      </div>
    </footer>
  );
}
