import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Nervous-System-Based Chiropractic in Lacey, WA",
  description:
    "Gentle chiropractic care in Lacey, WA, including Network Spinal and the Autonomic Regulation Method, with Dr. Kelsey Clevenger, DC.",
  alternates: { canonical: "/services/nervous-system-chiropractic/" },
};

export default function Page() {
  return (
    <ServicePage
      title="Nervous-system-based chiropractic"
      intro="Gentle chiropractic care that looks at the whole person and how your nervous system adapts to the stresses of life."
    >
      <h2>A gentle approach</h2>
      <p>
        Care at Sacred Flow is calm, unhurried and gentle. Dr. Kelsey uses light, specific contacts and pays
        close attention to how your body responds, so care always feels supportive.
      </p>
      <h2>Network Spinal</h2>
      <p>
        Network Spinal uses gentle touch along the spine to help the body notice and release patterns of tension.
        {/* Kelsey: add your own description. */}
      </p>
      <h2>The Autonomic Regulation Method</h2>
      <p>
        {/* Kelsey: add your description of the Autonomic Regulation Method. */}
        A method focused on supporting the autonomic nervous system, the part of you that manages rest,
        recovery and your response to stress.
      </p>
    </ServicePage>
  );
}
