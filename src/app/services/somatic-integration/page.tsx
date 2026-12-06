import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Somatic & Emotional Integration (NET, SRI) in Lacey, WA",
  description:
    "Neuro Emotional Technique and Somatic Respiratory Integration in a trauma-informed setting in Lacey, WA.",
  alternates: { canonical: "/services/somatic-integration/" },
};

export default function Page() {
  return (
    <ServicePage
      title="Somatic & emotional integration"
      intro="Body-based approaches for the stress and emotion we carry, offered in a trauma-informed space."
    >
      <h2>Neuro Emotional Technique (NET)</h2>
      <p>
        {/* Kelsey: add your description of NET. */}
        NET is a mind-body technique that looks at how stress and emotion can show up in the body.
      </p>
      <h2>Somatic Respiratory Integration (SRI)</h2>
      <p>
        {/* Kelsey: add your description of SRI. */}
        SRI uses breath, gentle touch and awareness to help you connect with your body.
      </p>
    </ServicePage>
  );
}
