# Babar Ali: AI engineer portfolio

[![Babar Ali, AI engineer. LLM products, from the model to the app.](app/opengraph-image.jpg)](https://babar-ali-portfolio.vercel.app)

**Live site:** https://babar-ali-portfolio.vercel.app  
**Resume:** [PDF](public/babar-ali-resume.pdf)

## The car on the homepage

The page opens with a small car that learns to drive while you watch. It crashes, learns from it and tries again. You can speed it up, wipe its memory or drop cones on the road.

It runs in the browser with Q-learning. The car sees five distance readings and picks one of three actions: steer left, go straight or steer right. A crash costs it 200 points. The code is in [`lib/driver.ts`](lib/driver.ts), and it is a small version of my CARLA self-driving project.

## Projects on the site

- **Lumora:** an AI guide you talk to in VR. My final-year project and a research prototype, not a medical device.
- **Medical scans:** a slider that compares the original scan with the model's result.
- **Autonomous driving:** a car trained in the CARLA simulator.
- **More builds:** 12 smaller projects, with links to the code where it is public.

## Built with

Next.js 16, React 18, TypeScript and plain CSS. Hosted on Vercel, with Formspree for the contact form.

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/BraWler66/Portfolio-Babar.git
cd Portfolio-Babar
npm install
npm run dev
```

Then open http://localhost:3000.

To show an email address on the site, set `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local`. It is optional.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/page.tsx` | The whole page |
| `app/globals.css` | All styles |
| `lib/profile.ts` | Links, work, skills and project cards |
| `lib/driver.ts` | The learning car |
| `components/site/` | Track, signature logo, videos, scan slider and contact form |
| `resume/` | Resume source. `build.ps1` turns it into the PDF (Windows, uses Edge) |

## Contact

Use the form on the [live site](https://babar-ali-portfolio.vercel.app).
