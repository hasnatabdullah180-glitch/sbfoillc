export const SITE = {
  name: "SBFOI LLC",
  url: "https://www.example.com", // TODO: replace with your real domain after deploying
  email: "sbfoiweb@gmail.com",
  state: "New Mexico, USA",
  entityId: "0008143291",
  formed: "November 10, 2026",
  owner: "Md Rakibul Hasan",
  description:
    "SBFOI LLC is a New Mexico limited liability company focused on e-commerce development, wholesale product sourcing, business consulting and international business development.",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/our-business", label: "Our Business" },
  { href: "/wholesale-ecommerce", label: "Wholesale & E-commerce" },
  { href: "/business-consulting", label: "Consulting" },
  { href: "/contact", label: "Contact Us" },
];

export const LEGAL = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export const mailto = (subject = "") =>
  `mailto:${SITE.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
