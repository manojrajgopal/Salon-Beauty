import SectionHeading from "@/components/ui/SectionHeading";
import MembershipTiers from "@/components/sections/MembershipTiers";
import Button from "@/components/ui/Button";

export default function MembershipHome() {
  return (
    <section className="edge py-section">
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          index="05 / 06"
          eyebrow="Belong to the house"
          title="Membership, not a subscription."
          className="max-w-2xl"
        />
        <Button href="/membership" variant="ghost" size="sm">
          Compare all benefits →
        </Button>
      </div>
      <MembershipTiers />
    </section>
  );
}
