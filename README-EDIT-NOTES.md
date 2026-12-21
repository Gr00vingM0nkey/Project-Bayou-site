# Project Bayou website

This is the updated Next.js website for Project Bayou.

## Run locally

Use Node.js 20.9 or newer. From this project directory, install the dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open http://localhost:3000 in a browser.

To check the production build:

```bash
npm run build
npm run start
```

## Content and embeds

- The team, outreach timeline, and other project content use the project information supplied by the team.
- The Articles section contains the five supplied Substack post embeds, rendered as direct Substack iframes so every card displays.
- Subscribe buttons link to https://projectbayou.substack.com/subscribe.
- Each article retains a direct Substack link as a fallback when JavaScript is unavailable.
- Existing image files in `public/` were not edited or replaced.

The Substack cards require an internet connection to load the iframe content from Substack.

## Deployment

This is a Next.js application. Deploy it to a host that supports Next.js, such as Vercel, or configure a compatible Node.js host. It is not a plain static site that can be published by uploading the ZIP to GitHub Pages without additional export and hosting configuration.
