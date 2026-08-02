# HAYL Creative House website

This is the complete multi-page portfolio website for HAYL Creative House. It includes Home, About, Services, Work, 17 project pages, Contact, and a custom 404 page.

## Start and preview

1. Install Node.js 20 or newer.
2. Open this folder in a terminal.
3. Run `pnpm install` (or `npm install`).
4. Run `pnpm dev` (or `npm run dev`).
5. Open `http://localhost:3000` in a browser.

For a production check, run `pnpm build`, then `pnpm start`.

## Brand and videos

- Logos belong in `public/brand/`.
- Portfolio video URLs and dimensions are centralized in `public/data/projects.json`.
- `src/data/projects.ts` is the single typed project-data adapter used by every Next.js page and component.
- Add poster URLs to the `poster` fields when posters are available.

The website streams portfolio videos from the public Supabase Storage bucket and lazy-loads them near the viewport.

## Add a project later

1. Upload the video to the `portfolio-videos` Supabase bucket.
2. Add its public URL and dimensions to `public/data/projects.json`.
3. Add its number to `projectNumbers` in `src/data/projects.ts`.

The Work grid and detail page will be generated automatically.

## Add contact details

Open `src/config/contact.ts` and insert HAYL’s real email, phone, WhatsApp, or Instagram values. Empty channels remain hidden. The form deliberately does not claim to send until real delivery is connected.

## Change colors

The five brand colors are together at the top of `src/app/globals.css` as easy-to-edit variables.

## Deploy later

The site can be deployed to Vercel or any host that supports Next.js. Before deployment, replace the placeholder `https://hayl.example` in metadata, sitemap, and robots files with the real domain, then connect the contact form to the chosen email or form service.

## Current limitations

- All 18 project videos are connected to Supabase and displayed in numeric order.
- Poster URLs have not been supplied.
- A real production domain and contact delivery endpoint still need to be supplied.
