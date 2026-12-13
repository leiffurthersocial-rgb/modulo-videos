# Modulo Videos

A minimalist portfolio and video library for AI-generated videos, made with Claude and other AI tools.

Built with Next.js (App Router), TypeScript and Tailwind CSS. There is no database: every video is one entry in [`data/videos.ts`](data/videos.ts).

## Run locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run build`     | Production build                    |
| `npm run start`     | Serve the production build          |
| `npm run typecheck` | Type-check the project              |

## Add a video

1. **Add the files.** Put them in `public/`, or host them elsewhere and use the full URL:
   - Video: `public/videos/my-video.mp4` (MP4/H.264 plays almost everywhere; WebM also works)
   - Thumbnail: `public/thumbnails/my-video.jpg` (16:9, around 1280×720)
   - Captions (optional): `public/captions/my-video.en.vtt` ([WebVTT](https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API) format)

2. **Add an entry** to the `videos` array in `data/videos.ts`:

   ```ts
   export const videos: Video[] = [
     {
       slug: "my-video",                       // page URL: /videos/my-video
       title: "My Video",
       description: "What it is and how it was made.",
       date: "2026-01-31",                     // YYYY-MM-DD
       videoUrl: "/videos/my-video.mp4",
       thumbnail: "/thumbnails/my-video.jpg",
       thumbnailAlt: "A red cube rotating over a white floor", // optional
       tools: ["Claude", "Runway"],
       tags: ["abstract", "loop"],
       duration: "1:24",                       // m:ss or h:mm:ss
       captions: [                             // optional
         { src: "/captions/my-video.en.vtt", srclang: "en", label: "English", default: true },
       ],
     },
   ];
   ```

3. Run `npm run dev` and check it. Commit and push; Vercel deploys it.

Notes:

- `slug` must be unique (the build fails on duplicates). Use lowercase letters, numbers and hyphens.
- Videos are listed newest first by `date`.
- Tag and tool filters on the home page are built automatically from your entries.
- Keep caption files in `public/captions`. Captions served from another domain only work if that server sends CORS headers.
- Large video files make the Git repository heavy. For anything beyond a few small clips, host videos on a storage service or CDN (for example Vercel Blob, Cloudflare R2, S3 or Bunny) and put the URL in `videoUrl`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to https://vercel.com/new and import the repository. Vercel detects Next.js; keep the default settings.
3. Click **Deploy**.

Every push to the default branch then deploys to production, and every other branch gets a preview URL.

Optional: set the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://modulo.example.com`) if you use a custom domain, so link previews use the right URL. Without it the Vercel production URL is used.

## Project structure

```
app/
  layout.tsx            Root layout: font, header, footer, theme
  page.tsx              Home: intro and video grid
  about/page.tsx        About page
  videos/[slug]/page.tsx  Video page (pre-rendered for each entry)
  not-found.tsx         404 page
  globals.css           Tailwind and color tokens (accent color lives here)
components/             UI components (cards, player, filters, theme toggle)
data/videos.ts          The video library: edit this file to add videos
lib/videos.ts           Helpers to read, sort and format video data
public/videos/          Video files
public/thumbnails/      Thumbnail images
public/captions/        Caption files (.vtt)
```

## Design

- One font (Inter), black, white and gray, plus a single accent color. Change the accent in `app/globals.css` (`--accent`, in both the light and `.dark` blocks).
- Light and dark mode follow the system setting. The toggle in the header overrides it and is remembered.
- Grid cards load only the thumbnail (lazily). The video page shows the thumbnail with a play button and loads the video only when you press play.
- Keyboard: a skip link, visible focus rings, and buttons with `aria-pressed` for filters. Thumbnails take `thumbnailAlt` as alt text, and the player supports caption tracks.
