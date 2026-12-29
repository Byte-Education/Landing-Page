# Byte Education Landing Page

The landing page for [Byte Education](https://byteeducation.net), which builds software and textbooks for students and educators learning to code. It showcases the products (College Companion, Course Studio, Textbook Editor, Coded Notes, Reckon), the textbook, and the services Byte Education offers.

## Tech stack

- [SvelteKit](https://svelte.dev/docs/kit) with [Svelte 5](https://svelte.dev) (runes mode)
- [Tailwind CSS 4](https://tailwindcss.com) with the forms and typography plugins
- TypeScript
- [Font Awesome](https://fontawesome.com) (free) icons
- [Bun](https://bun.sh) as the package manager (`bun.lock`)
- ESLint and Prettier for linting and formatting

## Getting started

Prerequisite: [Bun](https://bun.sh) (or another Node package manager, though the lockfile is for Bun).

```sh
bun install
bun run dev
```

The dev server runs at http://localhost:5173.

## Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `bun run dev`       | Start the dev server                         |
| `bun run build`     | Create a production build                    |
| `bun run preview`   | Preview the production build locally         |
| `bun run check`     | Type-check with `svelte-check`               |
| `bun run lint`      | Check formatting (Prettier) and lint (ESLint) |
| `bun run format`    | Format the codebase with Prettier            |

## Project structure

```
src/
  lib/
    components/   Page sections: Nav, Hero, Products, Book, About, Footer, ThemeToggle
    data/
      products.ts Product and service content shown on the page
  routes/
    +layout.svelte
    +page.svelte  Composes the sections into the single landing page
    layout.css    Tailwind import and theme variables (light/dark)
static/
  logos/          Product logos
  robots.txt
mockups/          Static HTML design mockup and its assets (not part of the build)
```

## Updating content

Products and services are defined in `src/lib/data/products.ts`. To add or edit a product, update the `products` array:

| Field         | Purpose                                              |
| ------------- | ---------------------------------------------------- |
| `id`          | Unique slug, used to link from the hero to the card  |
| `name`        | Display name                                         |
| `glyph`       | Short two-letter mark                                |
| `logo`        | Path to a logo in `static/logos/`                    |
| `description` | Card description                                     |
| `tags`        | Platform and category labels                         |
| `live`        | Whether the product is available                     |
| `href`, `cta` | Link target and button text                          |
| `comingsoon`  | Marks the product as upcoming                        |

Add the logo file to `static/logos/` and reference it as `/logos/<file>`.

## Theming

Colors and fonts are CSS variables in `src/routes/layout.css`. The site follows the system color scheme and can be overridden with the theme toggle, which sets `data-theme` on the root element.

## Deployment

The project uses `@sveltejs/adapter-auto`, which detects supported hosting platforms. To target a specific platform, swap in the matching [adapter](https://svelte.dev/docs/kit/adapters) in `svelte.config.js`.
