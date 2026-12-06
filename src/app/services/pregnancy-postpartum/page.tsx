import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Pregnancy & Postpartum Chiropractor in Lacey, WA",
  description:
    "Webster trained prenatal and postpartum chiropractic care and BIRTHFIT coaching in Lacey, WA with Dr. Kelsey Clevenger, DC.",
  alternates: { canonical: "/services/pregnancy-postpartum/" },
};

export default function Page() {
  return (
    <ServicePage
      title="Pregnancy & postpartum chiropractic"
      intro="Supportive, gentle care through pregnancy, birth preparation and the postpartum season."
    >
      <h2>During pregnancy</h2>
      <p>
        Dr. Kelsey is trained in the Webster Technique, a chiropractic approach that focuses on the pelvis
        and the surrounding muscles and ligaments during pregnancy.
      </p>
      <h2>After birth</h2>
      <p>
        The postpartum season asks a lot of your body. Gentle care can be part of how you rest, recover and
        rebuild, and your little one is welcome to come along.
      </p>
      <h2>BIRTHFIT coaching</h2>
      <p>
        {/* Kelsey: describe what BIRTHFIT coaching with you looks like. */}
        As a BIRTHFIT coach, Dr. Kelsey can also support you with movement and preparation through each stage.
      </p>
    </ServicePage>
  );
}
