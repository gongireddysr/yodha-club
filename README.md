# Yodha Club — Website

Chapter 01: Choose Your Yodha. Mahabharata × anime heavyweight tees.
Black + gold, gada logo. Three warriors: 01 Krishna, 02 Drona, 03 Narada.

**Status: Step 1 static website, local only.** Not pushed, not deployed, no domain,
no database. The join form is UI only and does not save anything yet.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

Quality gates (run before calling any change done):

```bash
npm run typecheck
npm run lint
npm run build
```

Static site needs zero environment variables. `.env.example` is for the later
Supabase step only.

## Decisions locked so far

- Experience first: entrance → choose your Yodha → join first drop.
  No price/sizes at the entrance, no separate About, no shirt grid.
- Static first, AI/integrations later, everything free for now.
- Stack: Next.js + React + TypeScript + Tailwind, npm + lockfile.
- Public repo/website risk accepted by Kittu; still web-size preview images
  only — print-ready files never enter this project.
- Existing accounts only later: GitHub `gongireddysr`, Vercel team
  "Sai Krishna G's projects", Supabase org GSK. No new accounts.
- Coding rules: see `CODING_RULES.md`. Scope freeze, one job per file,
  `data/characters.ts` is the single source of truth, strict TypeScript,
  quality gates every change, preview before push/deploy.
- One step at a time: 1 static site → 2 GitHub repo → 3 Vercel preview →
  4 domain → 5 Supabase form → 6 Instagram → 7 Character Vault/agents.
  Nothing pushed/deployed/bought/published without Kittu's approval.

## Assets used (web previews, swappable)

Source folder: `workspace/goals/t-shirt-brand-first-sale-by-oct-31/files/brand/`
Resized/converted to WebP, max ~900px wide, in `public/images/`:

- `yodha-club-logo.webp` ← `media-generation-yodha-club-profile-pic-square-0-b091d2ce-….webp`
- `krishna-preview.webp` ← `krishna-final-preview-on-black.png`
- `drona-preview.webp` ← `dronacharya-final-preview-on-black.png`
- `narada-preview.webp` ← `media-generation-narada-tshirt-sample-1-0-b7a61d24-….webp`
  (latest Narada white-tee sample, cropped)

Open: which Krishna version and which Narada picture are final is still
Kittu's call. Swap = replace the WebP file + update `data/characters.ts`
dimensions if they change. Final tagline/copy approval also open.

## Parking lot (not v1)

- Supabase join-form saving, spam protection beyond honeypot
- Domain `yodhaclub.com` (checked available 2026-12-15, $11.90/yr — recheck)
- Vercel Pro vs free commercial host decision before public selling
  (Hobby free plan is non-commercial only)
- Name/trademark check before ads, bulk printing, packaging
- Instagram `@yodhaclub_official` link/bio/posting connection
- Character Vault, AI agents, cart/payment/login/CMS, 3D/heavy animation
- Artist final/commercial-use confirmation before selling
