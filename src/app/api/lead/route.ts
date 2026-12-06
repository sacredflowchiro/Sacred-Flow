import { NextResponse } from "next/server";
import { consentText, contactConsentText } from "@/lib/site";

// Sends website contact-form leads into Connect (GoHighLevel / LeadConnector).
// The token is read here, on the server, and never reaches the browser.

const API = "https://services.leadconnectorhq.com";
const API_VERSION = "2021-07-28";
// Which tags and source each form gets. The browser only says which form it
// is; the tags themselves are decided here so visitors can't add their own.
// "ls - website" is on both, so the new-lead alert in Connect fires for both.
const FORMS = {
  contact: { source: "Website form", tags: ["ls - website"], noteTitle: "Website contact form submission" },
  wellness: {
    source: "Website - NET Wellness Check",
    tags: ["ls - website", "lead", "net wellness check"],
    noteTitle: "Signed up for the NET Wellness Check on the website (then sent on to the Wellness Check)",
  },
} as const;
type FormType = keyof typeof FORMS;
const MIN_FILL_MS = 2500; // humans take longer than this to fill the form

type LeadInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  consentTransactional: boolean;
  consentMarketing: boolean;
  contactConsent: boolean;
};

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Turns a US phone number into +1XXXXXXXXXX. Returns "" if it can't.
function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return "";
}

function validate(body: Record<string, unknown>, isWellness: boolean):
  | { ok: true; lead: LeadInput }
  | { ok: false; error: string } {
  const lead: LeadInput = {
    firstName: str(body.firstName, 80),
    lastName: str(body.lastName, 80),
    email: str(body.email, 200).toLowerCase(),
    phone: str(body.phone, 40),
    message: str(body.message, 3000),
    consentTransactional: body.consentTransactional === true,
    consentMarketing: body.consentMarketing === true,
    contactConsent: body.contactConsent === true,
  };

  if (!lead.firstName) return { ok: false, error: "Please enter your first name." };
  if (!EMAIL_RE.test(lead.email)) return { ok: false, error: "Please enter a valid email address." };
  if (lead.phone) {
    const normalized = normalizePhone(lead.phone);
    if (!normalized) return { ok: false, error: "Please enter a 10-digit US phone number." };
    lead.phone = normalized;
  }
  if (isWellness && !lead.phone) return { ok: false, error: "Please enter your mobile number." };
  if (isWellness && !lead.contactConsent) {
    return { ok: false, error: "Please check the box agreeing to be contacted by email and phone to continue." };
  }
  if ((lead.consentTransactional || lead.consentMarketing) && !lead.phone) {
    return { ok: false, error: "Please add your mobile number so we can text you." };
  }
  return { ok: true, lead };
}

async function ghl(path: string, token: string, body: unknown) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Version: API_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  return { ok: res.ok, status: res.status, data };
}

function buildNote(lead: LeadInput, ip: string | null, form: (typeof FORMS)[FormType]): string {
  const now = new Date();
  const pacific = now.toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
    dateStyle: "long",
    timeStyle: "short",
  });
  const lines = [
    form.noteTitle,
    `Submitted: ${pacific} Pacific (${now.toISOString()})`,
    "",
    "Message:",
    lead.message || "(none)",
    "",
    ...(lead.contactConsent ? [`Email and phone call consent: YES, checked: "${contactConsentText}"`, ""] : []),
    "Texting consent:",
    `- Appointment texts: ${lead.consentTransactional ? "YES, checked" : "No"}`,
    `- Marketing texts: ${lead.consentMarketing ? "YES, checked" : "No"}`,
  ];
  if (lead.consentTransactional || lead.consentMarketing) {
    lines.push(
      `Consent given ${now.toISOString()} for ${lead.phone}${ip ? ` from IP ${ip}` : ""}.`,
      "Wording shown:",
    );
    if (lead.consentTransactional) lines.push(`"${consentText.transactional}"`);
    if (lead.consentMarketing) lines.push(`"${consentText.marketing}"`);
  }
  return lines.join("\n");
}

const FAIL_MESSAGE =
  "Sorry, something went wrong sending your message. Please text or call us at (360) 349-8815, or email care@sacredflow.life.";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Spam checks: the hidden "website" field is only ever filled in by bots,
  // and real people take more than a couple of seconds to fill in the form.
  // Bots get a normal-looking success so they don't retry.
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if (str(body.website, 200) || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const isWellness = body.formType === "wellness";
  const result = validate(body, isWellness);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }
  const lead = result.lead;
  const form = FORMS[isWellness ? "wellness" : "contact"];

  const token = process.env.GHL_PRIVATE_INTEGRATION_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!token || !locationId) {
    console.error("[lead] GHL_PRIVATE_INTEGRATION_TOKEN or GHL_LOCATION_ID is not set");
    return NextResponse.json({ ok: false, error: FAIL_MESSAGE }, { status: 500 });
  }

  // 1. Create the contact, or update it if this email/phone already exists.
  const upsert = await ghl("/contacts/upsert", token, {
    locationId,
    firstName: lead.firstName,
    lastName: lead.lastName || undefined,
    email: lead.email,
    phone: lead.phone || undefined,
    source: form.source,
  });
  const contactId = (upsert.data as { contact?: { id?: string } } | null)?.contact?.id;
  if (!upsert.ok || !contactId) {
    console.error("[lead] upsert failed", upsert.status, JSON.stringify(upsert.data));
    return NextResponse.json({ ok: false, error: FAIL_MESSAGE }, { status: 502 });
  }

  // 2. Add the tag. This uses the add-tags endpoint, which adds to a contact's
  //    existing tags, so a returning patient's other tags are never replaced.
  //    The new-lead alert in Connect is triggered by this tag.
  const tag = await ghl(`/contacts/${contactId}/tags`, token, { tags: [...form.tags] });
  if (!tag.ok) {
    console.error("[lead] add tag failed", tag.status, JSON.stringify(tag.data));
    return NextResponse.json({ ok: false, error: FAIL_MESSAGE }, { status: 502 });
  }

  // 3. Save the message and consent record as a note. The lead is already in
  //    Connect by now, so a failure here is logged but not shown to the visitor.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
  const noteBody = { body: buildNote(lead, ip, form) };
  let note = await ghl(`/contacts/${contactId}/notes`, token, noteBody);
  if (!note.ok) note = await ghl(`/contacts/${contactId}/notes`, token, noteBody); // one retry
  if (!note.ok) {
    console.error("[lead] add note failed", note.status, JSON.stringify(note.data));
  }

  return NextResponse.json({ ok: true });
}
