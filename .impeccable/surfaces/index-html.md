---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: portfolio home (site/index.html)

Mode: Persuade. A Lebanese recruiter or tech lead decides to contact Karl or download his CV.

## Brief (confirmed 2026-11-26)
- Audience: recruiters and tech leads at software companies in Lebanon, arriving from a CV or LinkedIn, on a laptop or phone. They scan for about 30 seconds.
- Must land in one screen: full-stack .NET developer; C#, ASP.NET and SQL Server daily at Brain SARL; open to on-site, hybrid or remote; Email / WhatsApp / CV within reach.
- Section order:
  1. Name plate and Register
  2. 01 Work: Brain SARL case study (words only), then Ask Dr. Scott (.NET API first), Hockey, Tacos, BEL (not featured, catalogue shot captioned honestly)
  3. 02 Experience: three jobs plus Next stop, all visible, with the map as an illustration and the 1940s panorama
  4. 03 Stack: picker with a hint
  5. 04 Proof: Kanz, badges, USJ (no Baccalaureate)
  6. Scouts: one line plus the Départ link
  7. Contact: direct plates (WhatsApp, phone, email, LinkedIn, GitHub, CV); no form
- Cut: marquee, pulse, rotators, hover tilt, giant footer wordmark, clock activity guesses.
- Plates only for section names and actions. No invented numbers (no district number, no Brain metrics, no C# repo links).
- Constraints: static HTML/CSS/JS, no build step, GitHub Pages. Readable without JS. WCAG AA. English body copy; Arabic only on plates. Keep the OSM and Library of Congress credits.

## Direction contract
THESIS: Karl's career is a street in the Metn, and every section is named on a Beirut blue enamel plate in Arabic and English. The page refuses the developer-portfolio default of a big hero, rotating title and card grid: the hero is a name plate and a municipal register of facts.

OWN-WORLD: The ground is cool concrete grey with fine aggregate speckle. Plates are cobalt vitreous enamel with a white inset rim, rounded corners and screw heads. Registers are white enamel with cobalt rules. Ink is navy. Type: tall condensed municipal capitals on plates, Kufi Arabic above them, and a plain grotesque for reading. No cream, no red, no gradients beyond enamel sheen.

STORY: The visitor reads "Karl Andraos, full-stack .NET developer", sees Brain SARL and C#/ASP.NET/SQL Server in the register, reads one .NET case study as numbered steps, sees every job as numbered stops along the Metn route, and taps WhatsApp, Email or CV.

FIRST VIEWPORT: Desktop 1440: the nav plates run across the top with CV on the right. Below, a cobalt name plate fills the left 58%, with Arabic كارل أندراوس above KARL ANDRAOS in capitals and the Mansourieh · Metn tag. A white "Full-stack .NET developer" sub-plate sits under it. The right 32% holds the white Register: a small portrait, then Now, Daily, Web, Studied, Proof and Open to, then the Email (primary), WhatsApp and CV plates. The 01 Work plate and its steps start at the fold. Phone: the name plate, then a full-width Email / WhatsApp / CV row, then the Register.

FORM: Beirut Street Plates, position 6 of 7 on the grounded list; seed:a4bc950964dc4e19. Raises: always-present options (cathode), true numbered map (ekiben), uniform record fields (dossier), fixed numbered stations (darkroom), motion that freezes complete (multiplane). Signature interaction: the job list and the map are linked, so hovering, focusing or scrolling a job lights its stop plate and draws the route to it once; nothing hides.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
