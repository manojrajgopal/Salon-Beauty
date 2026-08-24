import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Maison Luméa collects, uses and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="August 2026"
      intro="Your trust is part of the experience. This policy explains what we collect, why, and the control you keep over your information."
      sections={[
        {
          id: "collect",
          heading: "What we collect",
          body: [
            "We collect information you provide directly — your name, contact details, appointment history and any preferences or health notes you choose to share so we can care for you safely.",
            "We also collect limited technical data when you use this site, such as your device type and pages visited, to keep the experience fast and secure.",
          ],
        },
        {
          id: "use",
          heading: "How we use it",
          body: [
            "To manage your bookings, personalise your treatments, and — only with your consent — to send you seasonal invitations and beauty intelligence.",
            "We never sell your data. We share it only with the trusted providers who help us operate, under strict confidentiality.",
          ],
        },
        {
          id: "rights",
          heading: "Your rights",
          body: [
            "You may access, correct or delete your personal information at any time, and withdraw marketing consent with a single click.",
            `To exercise any right, simply write to us at ${site.email}. We respond within 30 days.`,
          ],
        },
        {
          id: "security",
          heading: "How we protect it",
          body: [
            "Personal data is encrypted in transit and at rest, and access is limited to team members who need it to serve you.",
            "We retain information only for as long as necessary to provide our services and meet our legal obligations.",
          ],
        },
        {
          id: "cookies",
          heading: "Cookies",
          body: [
            "We use essential cookies to run the site and, with your permission, analytics cookies to understand how it is used. You can decline non-essential cookies without affecting your ability to book.",
          ],
        },
      ]}
    />
  );
}
