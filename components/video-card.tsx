import Link from "next/link";
import type { Video } from "@/data/videos";
import { formatDate, toIsoDuration } from "@/lib/videos";

export function VideoCard({ video }: { video: Video }) {
  return (
    <article className="group relative">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-subtle">
        {/* Only the thumbnail loads on the grid; the video itself loads on its page when played. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={video.thumbnail}
          alt={video.thumbnailAlt ?? `Thumbnail for “${video.title}”`}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {video.duration && (
          <time
            dateTime={toIsoDuration(video.duration)}
            className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-white"
          >
            <span className="sr-only">Duration: </span>
            {video.duration}
          </time>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <h2 className="text-[15px] font-medium leading-snug">
          <Link
            href={`/videos/${video.slug}`}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent focus-visible:outline-none"
          >
            {video.title}
          </Link>
        </h2>
        <p className="text-xs text-muted">
          <time dateTime={video.date}>{formatDate(video.date)}</time>
          {video.tools.length > 0 && <span> · {video.tools.join(", ")}</span>}
        </p>
      </div>
      {/* Visible focus ring around the whole card when its link is focused via keyboard. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-xl ring-2 ring-transparent group-has-[a:focus-visible]:ring-accent"
      />
    </article>
  );
}
