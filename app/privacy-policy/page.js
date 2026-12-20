import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How SBFOI LLC collects, uses and protects information submitted through this website.",
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 18, 2026"
      intro={`This Privacy Policy explains how ${SITE.name} ("we", "us") handles information when you visit this website or contact us.`}
      sections={[
        {
          h: "Information We Collect",
          p: [
            "We collect only the information you choose to send us, such as your name, company name, email address and the contents of your message when you email us or use the contact form.",
            "This website does not require you to create an account and does not process payments.",
          ],
        },
        {
          h: "How We Use Information",
          p: [
            "We use the information you provide to respond to your inquiry, evaluate potential business relationships and maintain business records. We do not sell your personal information.",
          ],
        },
        {
          h: "Contact Form and Email",
          p: [
            "The contact form on this website opens your own email application to send a message to our business email address. Messages are handled through our email provider.",
          ],
        },
        {
          h: "Cookies and Analytics",
          p: [
            "This website does not intentionally use advertising cookies. If we add analytics tools in the future, we will update this policy.",
          ],
        },
        {
          h: "Sharing of Information",
          p: [
            "We do not share your information with third parties except service providers who help us operate our business (such as email and hosting providers), or when required by law.",
          ],
        },
        {
          h: "Data Security and Retention",
          p: [
            "We take reasonable steps to protect the information we receive. We keep business correspondence only as long as needed for business or legal purposes.",
          ],
        },
        {
          h: "Your Choices",
          p: [
            `You may contact us at ${SITE.email} to request access to, correction of, or deletion of information you have sent us.`,
          ],
        },
        {
          h: "Changes to This Policy",
          p: ["We may update this policy from time to time. The date above shows when it was last revised."],
        },
        {
          h: "Contact",
          p: [`${SITE.name}, a New Mexico limited liability company. Email: ${SITE.email}.`],
        },
      ]}
    />
  );
}
