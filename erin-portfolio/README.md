# Erin · Palae Thwe
Download [Portfolio-Preview.zip](./Portfolio-Preview.zip), extract it, and open `preview/index.html` for the finished offline website. All artwork, pages, fonts and interactions work without an internet connection. Email links use the visitor's default email app.

The Next.js App Router project retains the dependencies and lockfile from the original repository. Install with `pnpm install --frozen-lockfile`, then use `pnpm dev`. For a production server run `pnpm build` then `pnpm start`.

Edit projects, board captions and contact email in `lib/archive.mjs`. Layouts are in `lib/views.mjs`, styles in `app/globals.css`, and keyboard-accessible filtering and artwork controls in `public/interactions.js`. To regenerate the offline preview after an edit, run `node scripts/portable.mjs`.

Artwork is rendered from the supplied portfolio PDF. Numbered boards retain their original compositions. Cover images isolate the corresponding artwork for browsing. No social profile was identified in the supplied portfolio.
