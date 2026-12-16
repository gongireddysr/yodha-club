# Yodha Club Website — Coding Rules

Purpose: build the static website without crashes, messy files, or scope drift.
Rule zero: basic v1 first. New ideas go to the parking lot, not into code.

## 1. Scope freeze
- V1 only: Chapter 01 entrance, Krishna, Drona, Narada, Join first drop UI.
- No cart, payment, login, CMS, 3D, chatbot, agents, or database in static step.
- One step at a time. Finish, verify, show preview, then next step.

## 2. File structure — one job per file
```text
yodha-club/
  app/
    layout.tsx          # page shell, metadata, fonts
    page.tsx            # composition only: sections in order
    globals.css         # design tokens + base styles only
  components/
    hero.tsx
    character-section.tsx
    join-form.tsx
    sticky-join-bar.tsx
  data/
    characters.ts       # single source of truth for character content
  lib/
    validation.ts       # later, when form is connected
  public/
    images/             # web-size WebP previews only, never print-ready files
  README.md             # how to run, decisions, parking lot
```
- `page.tsx` never contains character copy or big markup blocks.
- One reusable `CharacterSection`; never copy-paste Krishna/Drona/Narada sections.
- Adding a future character = add data + image. No new component copy.
- File names: kebab-case. Component names: PascalCase. No `final2`, `new`, `temp` files.

## 3. Single source of truth
- Character name, number, trait, symbol, accent, image path, tee colour: only in `data/characters.ts`.
- Colours/spacing tokens: only in `globals.css` / Tailwind theme. No random hex values inside components.
- Copy changes happen in data/README first, then render from there.

## 4. TypeScript crash prevention
- Strict TypeScript. No `any`. Every component prop typed.
- Character IDs are a fixed union type, not free strings.
- No optional data without a fallback UI.
- Validate external/form data before use; never trust browser input.
- Static site must build with zero environment variables. Form/database stays behind a clear disabled state until Supabase step.

## 5. React / Next.js method
- Server components by default. Client components only for real interaction: join form selection, sticky bar behaviour.
- State lives in the smallest component that needs it. No global state library in v1.
- No data fetching in static step. No API routes until Supabase step.
- Every interactive element works with keyboard, has visible focus, and has a real label.

## 6. Styling method
- Mobile-first. Design at 360–390px first, then desktop.
- Use `dvh` carefully with fallback; test scroll-snap so content is never trapped or cut off.
- Respect reduced-motion. No heavy animation libraries.
- No horizontal scroll. Tap targets at least 44px.

## 7. Images
- WebP previews only, sized for web, descriptive file names.
- Every image has alt text, width/height or aspect ratio to prevent layout shift.
- Missing image must show a designed fallback panel, not a broken icon or crash.
- Print-ready design files never enter the repo.

## 8. Dependencies
- Minimal only: Next.js, React, TypeScript, Tailwind. Nothing else without a written reason and Kittu approval.
- One package manager only: npm, because it is already available here. Commit `package-lock.json`.
- Never edit lockfile by hand. Never install two libraries for the same job.

## 9. Quality gates — every change, no exceptions
1. Type check passes.
2. Lint passes.
3. Production build passes.
4. Mobile check: 360px and 390px. Desktop check.
5. No console errors, broken images, broken links, or horizontal scroll.
6. Screenshot/preview shown to Kittu before push or deploy.
If a gate fails, work is not done. Fix or revert; never stack new code on a broken base.

## 10. Git method
- `main` always stays deployable.
- Small commits, one clear purpose each: `feat: hero section`, `fix: mobile scroll snap`.
- No secrets, `.env` files, passwords, or API keys in Git. `.env.example` only, with empty values.
- Before push: show changed files summary. Push/deploy only after Kittu approval.
- Rollback method: revert the bad commit; never force-push over history.

## 11. Change method
For every task: name the files to touch → make the smallest edit → run quality gates → screenshot → report what changed and what did not.
Ideas outside current step go to README parking lot.

## 12. Dry-run practice checks
- Add Karna later: data entry + image only. If component code must be copied, structure is wrong.
- Krishna image missing: fallback panel shows, page still scrolls, build still passes.
- Supabase down later: static page still loads; form shows honest error, never fake success.
- Change accent colour: one token/data edit, not hunting through components.
- Rename copy: one data edit, all screens update.
