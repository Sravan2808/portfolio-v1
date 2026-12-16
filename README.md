# Sravan Surya

![Samurai landscape from the portfolio banner](public/home/samurai-light.png)

I’m a full-stack developer building web apps and exploring AI. This portfolio brings together my projects, technical writing, and what I’m learning along the way.

[Live portfolio](https://www.sravansurya.in) · [Projects](https://www.sravansurya.in/view-projects) · [Blog](https://www.sravansurya.in/view-blogs)

## Portfolio previews

Desktop design previews exported from Figma. Select either image to see it at full size.

| Light mode | Dark mode |
| :---: | :---: |
| [![Light-mode portfolio with the samurai banner, projects, and blog](docs/portfolio-previews/homepage-light.png)](docs/portfolio-previews/homepage-light.png) | [![Dark-mode portfolio with the night banner, projects, and blog](docs/portfolio-previews/homepage-dark.png)](docs/portfolio-previews/homepage-dark.png) |

## Explore the portfolio

- **Projects** — Filter by topic and open individual project pages for demos, source links, and the stack behind each build.
- **Blog** — Read articles on web development, authentication, and embeddings.
- **Personal dashboard** — Browse my GitHub contributions, check what I’ve been listening to, or find my social profiles and résumé.
- **Design** — The layout adapts to desktop and mobile, with light and dark themes, dashed grid guides, and reduced-motion support.

## Run locally

Use Node.js 20.9 or later with npm. From the repository root, run:

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

The site can run with no local credentials. If you want to enable the visitor counter, add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to `.env.local`. The music widget uses a public ListenBrainz feed.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Build the production site |
| `npm start` | Serve the production build |

## Behind the site

Built with **Next.js, React, TypeScript, Tailwind CSS, and Motion**. The project and skills lists live in [components/Data.tsx](components/Data.tsx), article entries live in [lib/articles.ts](lib/articles.ts), and the theme and dashed guides are defined in [app/home.css](app/home.css).
