# portfolio-site-

Personal portfolio for Faraz Akhtar. Every entry on the resume gets its own full-screen animated card.

## Structure

- **Hero**: name, tagline and social links (GitHub, LinkedIn, Email, LeetCode)
- **What's inside?**: an index of resume sections that links to each one
- **GitHub activity**: contribution matrix for the username in `profile.github`. It shows the saved copy in `src/data/github-activity.json` first, then loads live data from the public [github-contributions-api](https://github.com/grubersjoe/github-contributions-api). To refresh the saved copy: `curl -o src/data/github-activity.json "https://github-contributions-api.jogruber.de/v4/Faraz011?y=last"`
- **Sections**: Education, Experience, Projects, Technical Skills, Research & Awards. Each section has a scroll-reveal heading followed by a stack of full-screen cards, one per item. The cards are sticky and stack over each other as you scroll. On small screens, where a card can be taller than the screen, it scrolls to its bottom edge first and then stays pinned while the next card covers it.
- **Footer**: contact

## Editing content

All content is in [`src/data/resume.ts`](src/data/resume.ts). Add, remove or reorder items there and the cards, index and menu update automatically. In `points`, wrap text in `**double asterisks**` to highlight it. Each item picks a `visual` (`halftone`, `wave`, `grid`, `rings`, `bars`, `scatter`) for its animated pixel canvas, and can show `stats` (animated counters) or a `badge`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

Stack: Vite, React 19, TypeScript, Motion, Geist / Geist Mono / Geist Pixel fonts. Deploys to Vercel or Netlify as a static site with no extra configuration.
