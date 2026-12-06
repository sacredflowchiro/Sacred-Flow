import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Massage & Bodywork in Lacey, WA",
  description:
    "Massage, soft tissue work, assisted stretching and massage memberships at Sacred Flow Chiropractic & Wellness in Lacey, WA.",
  alternates: { canonical: "/services/massage-bodywork/" },
};

export default function Page() {
  return (
    <ServicePage
      title="Massage & bodywork"
      intro="Soft tissue work to complement your chiropractic care, or simply to rest and restore."
    >
      <h2>Memberships</h2>
      <p>
        {/* Kelsey: confirm current memberships and prices before adding them here.
            The old site listed a full-hour membership and a half-hour assisted
            stretching and soft tissue membership. */}
        Monthly massage memberships make regular bodywork simple. Ask us about current options.
      </p>
      <h2>Add-ons</h2>
      <p>
        {/* Kelsey: confirm current add-ons (the old site listed hot stone and hot towel aromatherapy). */}
        Ask about add-ons to make your session even more relaxing.
      </p>
    </ServicePage>
  );
}
