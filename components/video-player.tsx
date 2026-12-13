"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/data/videos";

/**
 * Shows the thumbnail until the visitor presses play, then mounts the <video>.
 * Nothing of the video file is downloaded before that.
 */
export function VideoPlayer({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!playing || !ref.current) return;
    ref.current.focus();
    ref.current.play().catch(() => {
      // Autoplay can be blocked; the native controls are still available.
    });
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
      {playing ? (
        <video
          ref={ref}
          controls
          playsInline
          preload="metadata"
          poster={video.thumbnail}
          aria-label={video.title}
          className="size-full"
        >
          <source src={video.videoUrl} />
          {video.captions?.map((track) => (
            <track
              key={track.src}
              kind="captions"
              src={track.src}
              srcLang={track.srclang}
              label={track.label}
              default={track.default}
            />
          ))}
          <p className="p-6 text-sm text-white">
            Your browser can’t play this video.{" "}
            <a href={video.videoUrl} className="underline">
              Download it instead
            </a>
            .
          </p>
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${video.title}`}
          className="group absolute inset-0 size-full focus-visible:outline-offset-[-4px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={video.thumbnail}
            alt=""
            fetchPriority="high"
            className="size-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform group-hover:scale-105 group-hover:bg-accent group-hover:text-accent-fg sm:size-20">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 size-6 sm:size-7" fill="currentColor">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
