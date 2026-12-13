/**
 * Modulo Videos — the video library.
 *
 * This is the only place videos are defined. To add a video, add an object
 * to the `videos` array below. See README.md → "Adding a video" for details.
 *
 * Example entry (copy, uncomment and edit):
 *
 *   {
 *     slug: "my-first-video",               // URL: /videos/my-first-video (lowercase, hyphens)
 *     title: "My First Video",
 *     description: "A short description of the video and how it was made.",
 *     date: "2026-01-31",                   // YYYY-MM-DD
 *     videoUrl: "/videos/my-first-video.mp4",       // file in /public/videos, or a full https:// URL
 *     thumbnail: "/thumbnails/my-first-video.jpg",  // file in /public/thumbnails, or a full https:// URL
 *     thumbnailAlt: "A red cube rotating over a white floor", // optional, describes the thumbnail
 *     tools: ["Claude", "Runway"],
 *     tags: ["abstract", "loop"],
 *     duration: "1:24",                     // m:ss or h:mm:ss
 *     captions: [                           // optional, WebVTT files
 *       { src: "/captions/my-first-video.en.vtt", srclang: "en", label: "English", default: true },
 *     ],
 *   },
 */

export type CaptionTrack = {
  /** Path or URL to a WebVTT (.vtt) file. */
  src: string;
  /** BCP 47 language code, e.g. "en", "de". */
  srclang: string;
  /** Label shown in the player's caption menu, e.g. "English". */
  label: string;
  /** Turn this track on by default. */
  default?: boolean;
};

export type Video = {
  /** Unique, URL-safe identifier. Used for the page URL: /videos/[slug]. */
  slug: string;
  title: string;
  description: string;
  /** Publication date in YYYY-MM-DD format. */
  date: string;
  /** Path in /public (e.g. "/videos/file.mp4") or an absolute URL. */
  videoUrl: string;
  /** Path in /public (e.g. "/thumbnails/file.jpg") or an absolute URL. */
  thumbnail: string;
  /** Optional alt text for the thumbnail. Falls back to the title. */
  thumbnailAlt?: string;
  /** AI tools used, e.g. ["Claude", "Runway"]. */
  tools: string[];
  tags: string[];
  /** Human-readable duration, e.g. "0:45" or "1:02:10". */
  duration: string;
  /** Optional captions / subtitles. */
  captions?: CaptionTrack[];
};

export const videos: Video[] = [
  // Add your videos here.
];
