import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern bookings, memberships and your visit to Maison Luméa.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="August 2026"
      intro="A few clear agreements so every visit runs beautifully. By booking with Maison Luméa, you accept the following terms."
      sections={[
        {
          id: "bookings",
          heading: "Bookings & deposits",
          body: [
            "Appointments can be made online, by phone or in person. For services with our senior team, a card may be held to secure the reservation.",
            "Please arrive five minutes early. Late arrivals may result in a shortened service to protect the guest who follows you.",
          ],
        },
        {
          id: "cancellations",
          heading: "Cancellations",
          body: [
            "We ask for 48 hours' notice to rearrange without charge. Within 48 hours, 50% of the service value is retained; for no-shows, the full value applies.",
            "We understand life happens — please speak to us, and we will always try to help.",
          ],
        },
        {
          id: "memberships",
          heading: "Memberships",
          body: [
            "Memberships renew automatically unless cancelled with 30 days' notice. Included treatments are personal and, where stated, roll over for a limited period.",
            "Membership benefits cannot be exchanged for cash and may be revised with reasonable notice.",
          ],
        },
        {
          id: "liability",
          heading: "Health & liability",
          body: [
            "Please disclose allergies, medical conditions and pregnancy before treatment so we can adapt safely. Certain services require a patch test in advance.",
            "Maison Luméa is not liable for reactions arising from undisclosed conditions.",
          ],
        },
        {
          id: "gift",
          heading: "Gift cards",
          body: [
            "Gift cards are valid for 12 months, are non-refundable and cannot be exchanged for cash. Lost cards cannot be replaced.",
          ],
        },
      ]}
    />
  );
}
