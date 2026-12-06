# Sacred Flow Chiropractic & Wellness website

The website for sacredflow.life. It's built with Next.js and hosted on Vercel. Contact form leads go straight into Connect (GoHighLevel / LeadConnector).

## Where things are

| What | File |
| --- | --- |
| Clinic name, address, phone, email, booking link | `src/lib/site.ts` (change it once here and it updates everywhere) |
| Texting consent wording (registered for A2P, do not edit) | `src/lib/site.ts` |
| Services list | `src/lib/services.ts` |
| Pages | `src/app/**/page.tsx` |
| Colors and fonts | `src/app/globals.css` (top of the file) |
| Contact form | `src/components/ContactForm.tsx` |
| Server route that sends leads to Connect | `src/app/api/lead/route.ts` |
| Old-address redirects | `next.config.ts` |

See `CONTENT-TODO.md` for everything Kelsey still needs to write or confirm before launch.

## How the contact form works

1. The visitor fills in the form at `/contact/`.
2. The form posts to `/api/lead/`, a server route. The Connect key is only ever read there, never in the browser.
3. Spam check: a hidden "website" field and a minimum time on the page. Bots are told the message was sent, but nothing goes to Connect.
4. The route calls Connect:
   - `POST /contacts/upsert` creates the contact, or updates the existing one with the same email or phone (source: "Website form").
   - `POST /contacts/{id}/tags` adds the `ls - website` tag. This *adds* to the contact's existing tags, so a returning patient's tags aren't replaced. The new-lead alert workflow in Connect should trigger on this tag.
   - `POST /contacts/{id}/notes` saves the message and a texting-consent record: which boxes were checked, the date and time, the phone number, the visitor's IP and the exact wording shown.
5. The visitor sees a thank-you message. If something fails, they're asked to text, call or email instead.

The NET Wellness Check sign-up page (`/wellness-check/`) uses the same form and route, without the message box. Those leads get the source "Website - NET Wellness Check" and the tags `ls - website`, `lead` and `net wellness check`, and are then sent on to the Wellness Check. The Wellness Check link is `wellnessCheckUrl` in `src/lib/site.ts`.

## Environment variables

Two values, set in **Vercel > Project > Settings > Environment Variables**. Tick Production and Preview, mark the token as Sensitive, then redeploy:

```
GHL_PRIVATE_INTEGRATION_TOKEN=pit-...
GHL_LOCATION_ID=...
```

`.env.example` lists the names with blank values. Never commit real values, and never add a `NEXT_PUBLIC_` prefix. If the key ever lands in GitHub, delete it in Connect (Settings > Private Integrations) and create a new one.

The Private Integration needs these permissions: **View Contacts** and **Edit Contacts**.

## Working on the site

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build, same as Vercel runs
```

To test the form locally, put the two values in a `.env.local` file. Git ignores it.
