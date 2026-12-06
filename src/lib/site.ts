// One source of truth for the clinic's details. Name, address and phone
// must read exactly the same everywhere, to match the Google Business Profile.

export const site = {
  name: "Sacred Flow Chiropractic & Wellness",
  legalName: "Synergistic Wellness, LLC",
  doctor: "Dr. Kelsey Clevenger, DC",
  url: "https://sacredflow.life",
  address: {
    street: "677 Woodland Square Loop SE, Ste C6",
    city: "Lacey",
    region: "WA",
    postalCode: "98503",
  },
  phone: "(360) 349-8815",
  phoneHref: "tel:+13603498815",
  smsHref: "sms:+13603498815",
  email: "care@sacredflow.life",
  bookingUrl: "https://sacredflowchiro.janeapp.com/",
  instagramUrl: "https://www.instagram.com/sacredflowchiro/",
} as const;

export const addressOneLine = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${addressOneLine}`)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(addressOneLine)}&output=embed`;

// Texting consent wording, exactly as registered for A2P. Do not edit.
export const consentText = {
  transactional:
    "By checking this box, I consent to receive text messages from Sacred Flow Chiropractic and Wellness regarding appointment scheduling, reminders, and follow-ups. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe. View our Privacy Policy and Terms of Service.",
  marketing:
    "By checking this box, I consent to receive marketing or promotional text messages from Sacred Flow Chiropractic and Wellness. Message frequency varies, message & data rates may apply. Text HELP for assistance, reply STOP to opt out.",
} as const;

export const nav = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
] as const;

export const tagline =
  "Nervous system care rooted in connection, presence, and your body\u2019s innate intelligence.";

// Gold corner banner on the home page. Set show: false to hide it after the event.
export const eventBanner = {
  show: true,
  line1: "Live Personal Growth Event \u00b7 Jan 16, 2027",
  line2: "BECOMING \u00b7 Explore & Get Tickets!",
  url: "https://www.tickettailor.com/events/limitlessimpactllc/2519772",
};

// Required on the Wellness Check sign-up. Covers email and phone calls only;
// the two texting boxes stay optional, as A2P registration requires.
export const contactConsentText =
  "Yes, Sacred Flow Chiropractic and Wellness may contact me by email and phone call about NET and my Wellness Check results.";

// NET Wellness Check. If NET gives Kelsey a personal practitioner link, put it here.
export const wellnessCheckUrl = "https://www.wellnesscheckonline.com/check1.php";
