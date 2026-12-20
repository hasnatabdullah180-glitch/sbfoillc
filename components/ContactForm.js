"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

/**
 * No backend: this builds a mailto: link and opens the visitor's email app.
 * To receive submissions directly, see README ("Contact form backend").
 */
export default function ContactForm() {
  const [v, setV] = useState({ name: "", company: "", email: "", type: "Wholesale / Supplier Inquiry", message: "" });
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${v.name}\nCompany: ${v.company}\nReply-to email: ${v.email}\nInquiry type: ${v.type}\n\n${v.message}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      v.type + (v.company ? " - " + v.company : "")
    )}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "mt-1.5 w-full rounded-md border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/30";

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="text-sm font-medium">Full name</label>
        <input id="name" required autoComplete="name" className={field} value={v.name} onChange={set("name")} />
      </div>
      <div>
        <label htmlFor="company" className="text-sm font-medium">Company</label>
        <input id="company" autoComplete="organization" className={field} value={v.company} onChange={set("company")} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">Your email</label>
        <input id="email" type="email" required autoComplete="email" className={field} value={v.email} onChange={set("email")} />
      </div>
      <div>
        <label htmlFor="type" className="text-sm font-medium">Inquiry type</label>
        <select id="type" className={field} value={v.type} onChange={set("type")}>
          <option>Wholesale / Supplier Inquiry</option>
          <option>Business Consulting</option>
          <option>International Business Development</option>
          <option>General Inquiry</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-medium">Message</label>
        <textarea id="message" required rows={6} className={field} value={v.message} onChange={set("message")} />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">Open Email to Send</button>
      </div>
    </form>
  );
}
