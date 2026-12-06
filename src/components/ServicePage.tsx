import Link from "next/link";
import BookingCta from "@/components/BookingCta";

export default function ServicePage({
  eyebrow = "Services",
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <p className="eyebrow"><Link href="/services/">{eyebrow}</Link></p>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
        </div>
      </section>
      <section className="alt">
        <div className="wrap narrow prose">{children}</div>
      </section>
      <BookingCta />
    </>
  );
}
