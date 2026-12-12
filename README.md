# EquiConnected

Website for the EquiConnected association — promoting harmonious relationships between horses and humans through Paddock Paradise, natural care, horsemanship, Mountain Trail, and equine-assisted coaching.

Built with Next.js 14 (static export) + Tailwind CSS. Deployed on GitHub Pages at equiconnected.org by the workflow in `.github/workflows/deploy.yml`: every push to `master` triggers an automatic rebuild and deploy (~2 minutes). The custom domain is set in `public/CNAME` and in the repo's Settings → Pages.

## Editing the site content (no coding required)

All page text and photos live in the `content/` folder — one JSON file per page, with `en` / `fr` / `de` sections side by side. Editors use **[Pages CMS](https://app.pagescms.org)**, a free editing interface on top of this GitHub repository.

### One-time setup (site owner)

1. Create a free GitHub account for the editor (if they don't have one).
2. Add them as a collaborator on this repository: GitHub → Settings → Collaborators → Add people.
3. The editor signs in at **app.pagescms.org** with their GitHub account and selects this repository. The editing screens are defined by `.pages.yml` in this repo.

### Editing workflow

1. Sign in at app.pagescms.org and open the site.
2. Pick a page under **Site pages**, choose the language section (Français / English / Deutsch), and edit the text fields. **Français is the main language:** photos, image layout, gallery photos and team portraits are set once in the French section and are shared with English and German (only the captions and text are translated per language).
3. To add a photo, use the image field on a block — uploads land in `public/images/` and are referenced automatically.
4. Hit **Save**. This creates a commit; GitHub Actions rebuilds and the change is live in ~2 minutes.

Body text supports simple formatting: a blank line starts a new paragraph, lines starting with `- ` become bullet points, and `**bold**` makes text bold.

### Where photos and texts appear

The design follows the original Horse naturally site (horsenaturally.com). In the French section of each page:

- **Grande photo d'en-tête** — the full-width banner at the top of the page (on the home page, the big photo under the title). Leave it empty for a page without a banner, as on the legal pages.
- **Phrase d'introduction** — the line under the page title (on the home page, the small line under the subtitle).
- **Blocs de contenu** — each block is a full-width band. "Cartes" and "Encadré" blocks sit on the green band; the others alternate white and pale green automatically. On the home page an "Image" block becomes a full-width photo strip.
- **Photo de la carte** — the photo at the top of each card (home page services).
- **Photo du bandeau bas** — home page only, the photo strip above the footer.
- **Galeries** — on the Galeries Photo page, each gallery's first photo is its cover.

In **Réglages du site**: the logo, the contact email shown in the footer and on the coming-soon page, and the Facebook page address (the Facebook icon only appears once it is filled in).

Anything structural — new pages, navigation changes, design tweaks — still needs a developer.

## Coming-soon mode and private preview

While **Réglages du site → Site en construction** is ticked in Pages CMS (`comingSoon` in `content/settings.json`), every public page shows a trilingual "coming soon" page and is marked noindex. The full site is always published at the unlisted preview address `https://equiconnected.org/apercu-2d108495/` (also noindex) so the team can review edits. Untick the box to launch.

The deploy runs `npm run build:site` (`scripts/build-site.mjs`), which builds the public site and the preview into `site/`.

## Newsletter (Supabase → Brevo)

Sign-ups from the footer form are stored in Supabase (`newsletter_subscribers`). **Brevo** writes and sends the newsletter; the `brevo-sync` Edge Function (`supabase/functions/brevo-sync/`) keeps the two in step:

- **New subscriber → Brevo.** A database trigger calls the function right after each sign-up; an hourly `pg_cron` job (`brevo-sync-hourly`) retries anything that failed. The contact is added to one Brevo list with a `LANGUAGE` attribute (FR/EN/DE).
- **Brevo unsubscribe/bounce → Supabase.** On the same runs (at most every 10 minutes) the function asks Brevo which contacts are unsubscribed or blocklisted and sets `unsubscribed_at` here. The row is kept, as a "do not write" record.

The function does nothing until two secrets exist (Supabase dashboard → Edge Functions → Secrets; never put them in the repo): `BREVO_API_KEY` and `BREVO_LIST_ID` (the number of the Brevo list). In Brevo, create a text contact attribute named `LANGUAGE` first; without it people are still added, just without a language. The database objects are in `supabase/migrations/`; redeploy the function from `supabase/functions/brevo-sync/index.ts` (it needs `verify_jwt` off: it takes no input and only works on what is already in the table).

Check it worked: Supabase → Edge Functions → `brevo-sync` → Logs, or `select email, brevo_synced_at from newsletter_subscribers`. Known limits: someone who unsubscribed cannot re-subscribe through the form (the email is unique and the row is kept); they must ask the association.

## Development

```bash
npm install
npm run dev        # local dev server on :3000
npm run build      # static export to out/
npm run typecheck
```

- Routes live under `src/app/[locale]/` and render content from `content/*.json` via `src/lib/content.ts`.
- Page content is a list of typed blocks rendered by `src/components/Blocks.tsx` (text, split, image, quotes, blockquote, cards, video, team, events, galleries, highlight).
- Each block renders as a full-width band; `toneFor` in `Blocks.tsx` picks its colour. Colours and fonts (Poppins headings, Roboto text, self-hosted in `src/fonts`) are in `tailwind.config.ts`.
- Navigation labels and UI strings (buttons, footer) are code-owned: `src/lib/nav.ts` and `src/lib/dictionary.ts`. The header shows the main menus plus one "À propos" menu built from the secondary pages (`getHeaderNav`).
- Any new content field must also be added to `.pages.yml` (French section, and the English/German sections if it is translated), or editors can't see or change it.
- Languages: `fr` (default — the bare domain redirects there via `public/index.html`), `en`, `de` — set in `src/lib/i18n.ts`. Each locale is its own root layout (`src/app/[locale]/layout.tsx`) so `<html lang>` is correct.
- `npm run build` also runs `scripts/postbuild.mjs`: it shrinks photos wider than 2000px in `out/images` (originals untouched) and installs the trilingual 404 page from `scripts/404.html`.
- Page titles/descriptions come from each page's CMS hero via `src/lib/metadata.ts`; `sitemap.xml` and `robots.txt` are generated from the menus.

> Note: the English and German texts started as AI translations. Have a native speaker review them before promoting those languages heavily.
