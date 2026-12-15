<h1 align="center">Sravan Surya</h1>

<p align="center">
  I build web apps and write about what I learn along the way.
</p>

<p align="center">
  <a href="https://www.sravansurya.in"><img src="public/home/samurai-light.png" width="728" alt="A samurai resting in a field of flowers at sunset"></a>
</p>

<p align="center">
  <a href="https://www.sravansurya.in"><strong>Visit portfolio</strong></a>
  &nbsp;·&nbsp;
  <a href="https://www.sravansurya.in/view-projects">Explore projects</a>
  &nbsp;·&nbsp;
  <a href="https://www.sravansurya.in/view-blogs">Read the blog</a>
</p>

## Selected work

**S2Chat** brings real-time AI chat, audio transcription, and web search into one conversation. [Explore S2Chat](https://www.sravansurya.in/ViewProject/s2chat)

**LeetLab** is a place to practice coding problems, run solutions against custom test cases, and track progress. [Explore LeetLab](https://www.sravansurya.in/ViewProject/leetlab)

**DevMatch** helps developers find collaborators, browse profiles, and send connection requests. [Explore DevMatch](https://www.sravansurya.in/ViewProject/devmatch)

## From the blog

- [From token IDs to cosine similarity](https://www.sravansurya.in/blog/embeddings-part-1) explores how text becomes vectors that can be compared.
- [JWT logout with Redis](https://www.sravansurya.in/blog/jwt-logout-redis) walks through invalidating tokens with a Redis blocklist.

---

<details>
<summary><strong>Run the portfolio locally</strong></summary>

Built with Next.js, React, TypeScript, Tailwind CSS, and Motion. The site includes light and dark themes, a responsive dashed grid, a GitHub contribution calendar, and a music widget powered by ListenBrainz.

Use Node.js 20.9 or later. From the repository root, run:

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` to lint the code or `npm run build` to create a production build.

The visitor counter is optional. To enable it, add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to `.env.local`.

</details>
