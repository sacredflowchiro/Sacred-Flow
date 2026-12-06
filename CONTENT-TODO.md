# Before launch: what's still needed

The site now matches the look and wording of the current sacredflow.life.

## Must do before launch

- [ ] **Privacy Policy** (`src/app/privacy-policy/page.tsx`): paste the current text from sacredflow.life/privacy-policy/ word for word. The address must stay `/privacy-policy/` (A2P texting registration).
- [ ] **Terms of Use** (`src/app/terms-of-use/page.tsx`): same, from sacredflow.life/terms-of-use/.
- [ ] Tell Tyler or Tash before switching forms, so they can point the new-lead alert at the `ls - website` tag. Wellness Check sign-ups also get the tags `lead` and `net wellness check`, for a separate Wellness Check follow-up workflow.

## Files from Kelsey

- [ ] **Logo**, original file (the current one was cut from a screenshot)
- [ ] **Photo of Dr. Kelsey** and the **three service photos**, original files (same reason)
- [ ] **Welcome video** file (the welcome section shows a placeholder)
- [ ] **Facebook page address**, for the Facebook icon
- [ ] **Recovery Lounge photo** (the card shows a warm glow placeholder)
- [ ] **NET Wellness Check link**: currently the general link. Ask NET for a personal practitioner link so results come to Kelsey, then update `wellnessCheckUrl` in `src/lib/site.ts`

## Decide

- [ ] **Reviews section** ("What People Are Saying"): not included yet. Washington's WAC 246-808-625 requires a notarized patient statement before a testimonial is used in advertising, so check before adding it back.
- [ ] **"BECOMING" event banner**: done, links to Ticket Tailor. After Jan 16, 2027, set `show: false` in `eventBanner` (`src/lib/site.ts`) to hide it.
- [ ] **Chat widget and accessibility button** from the current site: these are scripts from Connect. Ask Tyler or Tash for the chat widget code if you want to keep it.
