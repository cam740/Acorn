# Acorn Environment Services — Next.js + Payload CMS

A rebuild of [acornenvironment.com](https://www.acornenvironment.com) (formerly WordPress, custom theme `acorn-theme`) on **Next.js 16** with **Payload CMS 3** as the headless CMS. Payload runs inside the same Next.js app: the admin is at `/admin`, the REST API at `/api` and GraphQL at `/api/graphql`.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, React 19) |
| CMS | Payload 3 (admin, REST and GraphQL, Lexical rich text, drafts, live preview) |
| Database | Postgres (`@payloadcms/db-postgres`) |
| Media | Local disk in dev; Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set |
| Styling | Tailwind CSS v4 with the original theme's colours (#009833 / #37C666 / #3C4E69 / #D0DED3), Mulish font and components |
| Plugins | nested-docs (page hierarchy and URLs), SEO, form builder, redirects |

## Getting started

```bash
cp .env.example .env          # set DATABASE_URI and PAYLOAD_SECRET
npm install
npm run dev                   # http://localhost:3101 — admin at /admin
```

The first visit to `/admin` asks you to create an admin user (or run the seed with `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`).

In development Payload pushes schema changes straight to the database. Deployed environments only run the committed migrations in `src/migrations` (create a new one with `npm run payload -- migrate:create <name>` after changing the schema).

### Importing the content from the live WordPress site

The scraped content is committed to `scripts/import/data/content.json`. To load it into an empty database:

```bash
npm run import:seed
```

The seed downloads every image into the Media collection and converts the HTML to Lexical rich text. It then creates the forms, testimonials, categories, pages, posts, header, footer, settings and redirects. You can safely run it again: existing documents are updated, not duplicated. `SEED_ONLY=globals,redirects` limits a run to some steps (`media, forms, testimonials, pages, posts, globals, redirects`).

To re-scrape the live site first (needs Python 3 with `beautifulsoup4` and `lxml`):

```bash
npm run import:scrape         # add -- --refresh to ignore the .wp-cache download cache
```

The scraper reads the page list, hierarchy, dates and Yoast SEO fields from the WordPress REST API, and the page sections from the rendered HTML. The theme prints a comment after every ACF flexible-content section (`<!--/Two column text with image -->`), and each section type maps to one layout block below. Gravity Forms are rebuilt as form-builder forms from their rendered fields.

## Content model

**Collections**

- **Pages**: nested via `parent`, so URLs match the old site (for example `/water-hygiene/legionella-testing/leeds`). Each page is built from layout blocks.
- **Posts** ("Help & Advice"): live at the site root (`/[slug]`) as they did on WordPress, and are built from the same layout blocks as pages, plus a featured image, excerpt and reading time for the header and cards.
- **Categories**
- **Testimonials**: the customer reviews shown in every "What our clients say" carousel.
- **Media**, **Users**
- **Forms** and **Form submissions** (form builder), **Redirects**

**Globals:**

- **Header:** navy top bar (Google rating graphic, "Book an appointment" and phone links), logo, dropdown menu, "Contact Us" button
- **Footer:** logo, address, phone, email, menu, social links, review badges, the expandable "Pest Control Near Me +" link groups, copyright and credit
- **Site settings:** company details, the floating call button, default SEO, blog wording (breadcrumb, "Read more", reading time label) and the 404 page

**Layout blocks.** Each one matches a section template of the old theme:

| Block | Old theme section | Used for |
|---|---|---|
| Home hero | `hero--home` | "Environmental Problem? We'll sort it." |
| Page hero | `hero--inner` | Breadcrumbs, heading, intro and buttons over a greyscale photo |
| Text & image | Two column text with image | Text with an image (circles or full-bleed oval), optional icon list, small logos and buttons |
| Text | Generic text block | Narrow rich text with green-tick lists |
| Heading with text | Heading with text | Heading left, text right |
| Columns | Multiple columns with image | Curved-header cards with the navy call band, image link cards, or location links |
| Icon steps (USPs) | USPS with image | "How it works" |
| Logos / accreditations | Logos/accreditations | CHAS, SafeContractor, NPTA… |
| FAQs | Frequently asked questions | Accordion |
| Reviews carousel | Reviews carousel | Testimonials over a photo |
| Form | Form | Navy or white text + form, or the one-line "How can we help?" bar |
| CTA banner | Footer call to action | Green "Speak with the team" strip |
| Image CTA | Fullwidth CTA / Large CTA | Green box over or beside a large image |
| Areas we cover | Areas we cover | Town list with live filter and "Load more" |
| Team profile | Team profile | Meet the Team |
| Stacked panels | stacked-blocks | Charity & community panels |
| Sponsorship banner | Sponsors | Winwick Spartans F.C. |
| Image, Gallery, Map | Image, product-gallery, map | |
| Latest posts carousel | news-carousel | "Industry news" |
| Post list | (posts page) | The `/help-and-advice` index, paginated |

## Routes

- `/` and `/[...slug]`: pages by full path, then posts by slug (`/what-is-water-recycling`), then the Redirects collection, then 404.
- `/help-and-advice`: a normal CMS page with the Post list block (`?page=2` for older posts).
- `/?p=123` and `/?page_id=123` (old WordPress short links): `src/proxy.ts` hands them to `/next/legacy`, which looks them up in Redirects.
- `/sitemap.xml`, `/robots.txt`
- `/next/preview?path=…`: draft preview for logged-in editors. The "Preview" button in the admin uses it.

Pages and posts are statically generated and revalidated hourly. Saving in the CMS revalidates the affected paths straight away.

## Editing content

All visible text, images, links and forms are editable in `/admin`. There are no hardcoded copy strings in the components.

| To change… | Go to |
|---|---|
| A page's sections (add, remove or reorder blocks) | **Pages** → page → *Layout* |
| A blog post | **Posts (Help & Advice)** |
| Menu, top bar, header button | **Header** |
| Footer address, menu, socials, "Near Me" link groups | **Footer** |
| Phone, email, floating call button, blog labels, 404 text | **Site settings** |
| Customer reviews | **Testimonials** |
| Form fields, confirmation messages and thank-you redirects | **Forms**. Submissions are in **Form submissions**. |
| Old URLs to redirect | **Redirects** |

- **Live preview:** pages and posts autosave drafts while you type. The live preview pane updates on each save, and *Publish changes* makes the edits live.
- **Readable names in the admin:** layout blocks are named after their heading, and list rows (menu items, cards, FAQs…) show their title. Editors can rename blocks.
- **Anchors:** a Form block's *Anchor* field (e.g. `book-a-visit`) lets buttons link to it with `#book-a-visit`.

## Deploying (Vercel)

The repo includes `vercel.json` (London region `lhr1`), which builds with `scripts/vercel-build.sh`. That script runs migrations, imports content when `SEED_ON_BUILD=1`, then runs `next build`.

1. Connect a **Neon Postgres** database to the project: Vercel → *Storage* → *Create Database* → Neon, in the London region. The app reads `POSTGRES_URL` / `DATABASE_URL` automatically.
2. Connect a **Vercel Blob** store. Media uploads go there via `BLOB_READ_WRITE_TOKEN`.
3. Set `PAYLOAD_SECRET`. `NEXT_PUBLIC_SERVER_URL` is optional: it defaults to the Vercel production or branch URL, so set it when you add the custom domain.
4. For the first deploy only, set `SEED_ON_BUILD=1`, plus `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` to create the first admin. The build then imports all content and media (a few minutes). Remove `SEED_ON_BUILD` afterwards.

If you build locally against a database that was created in dev (push) mode, Payload asks before running migrations. Either point `DATABASE_URI` at a fresh database or mark the initial migration as applied.

## Not carried over

- **Form notification emails.** Gravity Forms emailed the office; Payload stores submissions in **Form submissions** only. Add an email adapter (for example `@payloadcms/email-nodemailer` or Resend) in `payload.config.ts`, then set up emails on each form in the admin. The thank-you redirects (`/appointment-thank-you`, `/thank-you`) are a best guess at the old Gravity Forms confirmations.
- **Form placeholders and the phone field's country format.** The form builder has no placeholder setting; the one-line form shows its labels as placeholders instead.
- **Cookie consent banner.** The old site used a cookie-consent script; there are no tracking scripts in the new build, so add a banner if analytics are added.
- **Gallery lightbox.** Gallery images open in a new tab instead of a lightbox.
- **Images that are already broken on the live site** (seven files under `wp-content/uploads/2023/10/`, e.g. `USP_Reporting_V1.jpg`, `clearance-1024x384-1.jpg`) were skipped. Where the same file exists in another upload folder it was used instead.
- **Old links in the content** are imported as they are. Where the live site redirected them (for example the "Areas we cover" links to `/property-services/…` and `/pest-services/bees/…`), the same redirect was added to **Redirects**. Two already 404 on the live site (`/commercial-fire-alarm-testing`, `/water-hygiene/legionella-water-testing/doncaster`); fix or redirect them in the admin.
- **The test post "x"** (an embed of another post) was imported for completeness; delete it if it is not wanted.
