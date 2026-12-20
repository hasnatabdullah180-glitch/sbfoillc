import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the SBFOI LLC website.",
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 18, 2026"
      intro={`These Terms & Conditions govern your use of the ${SITE.name} website. By using this website you agree to these terms.`}
      sections={[
        {
          h: "About Us",
          p: [`${SITE.name} is a limited liability company registered in ${SITE.state}.`],
        },
        {
          h: "Website Information",
          p: [
            "The content on this website is provided for general information about our business. It is not an offer to sell products or a guarantee of any particular service, outcome or result.",
          ],
        },
        {
          h: "No Brand Affiliation",
          p: [
            "Third-party names, brands and trademarks are the property of their respective owners. Unless stated in writing, we are not affiliated with, endorsed by, or an authorized distributor of any brand.",
          ],
        },
        {
          h: "Consulting Services",
          p: [
            "Consulting services are advisory in nature. Any engagement will be agreed in writing, and we do not guarantee sales, revenue or business results.",
          ],
        },
        {
          h: "Intellectual Property",
          p: [
            "The SBFOI name, logo and website content belong to SBFOI LLC. You may not copy or reuse them without our written permission.",
          ],
        },
        {
          h: "Limitation of Liability",
          p: [
            "To the fullest extent permitted by law, SBFOI LLC is not liable for any indirect or consequential loss arising from use of this website or reliance on its content.",
          ],
        },
        {
          h: "Third-Party Links",
          p: ["This website may link to third-party sites. We are not responsible for their content or practices."],
        },
        {
          h: "Governing Law",
          p: ["These terms are governed by the laws of the State of New Mexico, USA."],
        },
        {
          h: "Changes and Contact",
          p: [`We may update these terms at any time. Questions may be sent to ${SITE.email}.`],
        },
      ]}
    />
  );
}
