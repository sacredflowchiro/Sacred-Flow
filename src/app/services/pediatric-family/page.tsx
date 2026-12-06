import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Pediatric & Family Chiropractor in Lacey, WA",
  description:
    "Gentle chiropractic care for babies, children and families in Lacey, WA with Dr. Kelsey Clevenger, DC.",
  alternates: { canonical: "/services/pediatric-family/" },
};

export default function Page() {
  return (
    <ServicePage
      title="Pediatric & family chiropractic"
      intro="Gentle care for babies, kids and grown-ups, in a space where the whole family feels welcome."
    >
      <h2>Care for little ones</h2>
      <p>
        Chiropractic care for children is very gentle, using about the pressure you&apos;d use to check a ripe
        piece of fruit. Dr. Kelsey takes time to make each visit calm and comfortable for your child.
      </p>
      <h2>Care for the whole family</h2>
      <p>
        Many families come in together. Ask us about scheduling visits back to back.
      </p>
    </ServicePage>
  );
}
