# Sravan Surya

![Samurai landscape from the portfolio banner](public/home/samurai-light.png)

I’m a full-stack developer building web apps and exploring AI. This portfolio brings together my projects, technical writing, and what I’m learning along the way.

[Live portfolio](https://www.sravansurya.in) · [Projects](https://www.sravansurya.in/view-projects) · [Blog](https://www.sravansurya.in/view-blogs) · [Learning journal](https://www.sravansurya.in/learning)

## Portfolio previews

Desktop design previews exported from Figma. Select either image to see it at full size.

| Light mode | Dark mode |
| :---: | :---: |
| [![Light-mode portfolio with the samurai banner, projects, and blog](docs/portfolio-previews/homepage-light.png)](docs/portfolio-previews/homepage-light.png) | [![Dark-mode portfolio with the night banner, projects, and blog](docs/portfolio-previews/homepage-dark.png)](docs/portfolio-previews/homepage-dark.png) |

## Explore the portfolio

- **Projects** — Filter by topic and open individual project pages for demos, source links, and the stack behind each build.
- **Blog** — Explore SQL transactions, authentication, email delivery, and embeddings. Use the table of contents to jump between sections on desktop or mobile.
- **Learning journal** — Select the printer beside the theme toggle to read my daily notes and images. Scroll through the receipt, jump between dates with **Older** and **Newer**, or press **Restart** to print from the newest entry again.
- **Personal dashboard** — Browse my GitHub contributions, check what I’ve been listening to, or find my social profiles and résumé.
- **Design** — The layout adapts to desktop and mobile, with light and dark themes, dashed grid guides, and reduced-motion support.

## Run locally

Use Node.js 20.9 or later with npm. Run these commands from the repository root.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). You can browse the portfolio, projects, and blog without credentials. The music widget reads a public ListenBrainz feed. The learning journal and visitor counter need Redis.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Build the production site |
| `npm start` | Serve the production build |

## Configure the learning journal and visitor counter

Create `.env.local` in the repository root and fill in the values below. Use a separate Redis database for development so testing an edit or deletion won’t change live entries.

```dotenv
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
LEARNING_EDITOR_KEY=
```

- **Redis** stores journal entries and the visitor count. The app also accepts `KV_REST_API_URL` and `KV_REST_API_TOKEN` in place of the Upstash variables.
- **Editor key** authorizes publishing, updating, and deleting entries. Use a randomly generated 20-character value. Leave it unset for a read-only journal.

Keep these values private. Restart the development server after changing `.env.local`. For a hosted deployment, set the variables in the hosting provider’s environment settings.

### Publish a daily note

1. Open the [local editor](http://localhost:3000/learning/edit) and choose a date. Each date holds one entry. Select a published date to edit or delete its note.
2. Enter a title and what you learned. Optionally add a direct image URL and a short image description. For Pinterest, use the image address on `i.pinimg.com` rather than a link to the pin page. Prefer HTTPS.
3. Enter the editor key and publish. The [public journal](http://localhost:3000/learning) shows the newest entry first. Link to a specific day with `/learning?date=YYYY-MM-DD`.

## Behind the site

Built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS 4**, and **Motion**.

| To update | Start here |
| --- | --- |
| Projects, skills, and social profiles | [Portfolio data](components/Data.tsx) |
| Articles and reading order | [Article index](lib/articles.ts), [article content](app/blog), and [post routing](app/blog/%5Bslug%5D/page.tsx) |
| Cloudinary artwork and local fallbacks | [Image map](config/cloudinary-images.json) and [media helpers](lib/media.ts) |
| Journal layout and printing animation | [Printer component](components/LearningPrinter.tsx) and [styles](components/LearningPrinter.module.css) |
| Journal storage and editing | [Redis helpers](lib/learning.ts) and [server actions](app/learning/actions.ts) |
| Theme colors and layout guides | [Homepage styles](app/home.css) |
