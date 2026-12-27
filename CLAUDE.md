@AGENTS.md

# CLAUDE.md

## Who you're working with
Junior developer. Explain important decisions briefly and push back
on weak approaches.

## Project
My freelance portfolio. The audience is local businesses in Cape Town.

## How to work
- Show a short plan and wait for approval before new features.
- One small change at a time. Ask before adding dependencies.
- After each change, check that I can explain it.

## Design
- Mobile first.
- Match the "Portfolio" Figma file. Its sample name, claims and projects
  are placeholders: use my real details.
- Fonts: Inter; IBM Plex Mono for small labels; Playfair Display italic
  only in the barber demo.
- Page #F6F2E9, cards #FFFCF5, grey bands #ECEDE9, borders #D4D5D2.
- Headings #101D32, body text #505C68, navy panels and buttons #142949.
- Logo blue #00A3E4: fills only, never text on a light background.
- Define colours and spacing once as CSS variables in globals.css.
- Rounded shapes. No emoji icons.
- Motion must respect reduced motion. Anything that loops needs a pause
  button.
- My approved colours, copy and section order are the starting point.
  If a skill suggests something better, show me the idea, why it's
  better and any trade-off. Wait for my approval before using it.

## Content
- Focus: booking websites. Bookings happen in a WhatsApp chat only: there is
  no back end, so never promise on-site booking or automatic messages.
- No prices anywhere on the site.
- Never name or show a client's business without confirmed permission.
- No invented testimonials, results or stats.
- No ranking or business growth guarantees.
- Label demo projects as "Demo". Never present them as client work.
- No filler text or "coming soon" cards on the live site.

## Standards
- Simple, readable TypeScript. Server Components by default.
- Plain CSS, including animations. No UI or animation libraries.
- Semantic HTML, keyboard access, visible focus, WCAG 2.2 AA.
- Content stays visible with reduced motion or JavaScript off.
- No dead links.
- Run lint, typecheck and build before saying something is done.