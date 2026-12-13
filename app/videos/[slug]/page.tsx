import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VideoPlayer } from "@/components/video-player";
import { formatDate, getAllVideos, getVideoBySlug, toIsoDuration } from "@/lib/videos";

type Props = { params: Promise<{ slug: string }> };

// Every video page is pre-rendered at build time; unknown slugs return 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllVideos().map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) return {};

  return {
    title: video.title,
    description: video.description,
    openGraph: {
      type: "video.other",
      title: video.title,
      description: video.description,
      images: [{ url: video.thumbnail, alt: video.thumbnailAlt ?? video.title }],
      videos: [{ url: video.videoUrl }],
    },
  };
}

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) notFound();

  return (
    <article className="pt-4 sm:pt-8">
      <Link href="/" className="mb-6 inline-block text-sm text-muted transition-colors hover:text-fg">
        ← All videos
      </Link>

      <VideoPlayer video={video} />

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_16rem] md:gap-16">
        <div>
          <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">{video.title}</h1>
          <p className="mt-2 text-sm text-muted">
            <time dateTime={video.date}>{formatDate(video.date)}</time>
            {video.duration && (
              <>
                {" · "}
                <time dateTime={toIsoDuration(video.duration)}>{video.duration}</time>
              </>
            )}
          </p>
          <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed">{video.description}</p>
        </div>

        <dl className="space-y-6 text-sm">
          {video.tools.length > 0 && <MetaList label="Tools" param="tool" values={video.tools} />}
          {video.tags.length > 0 && <MetaList label="Tags" param="tag" values={video.tags} />}
        </dl>
      </div>
    </article>
  );
}

function MetaList({ label, param, values }: { label: string; param: string; values: string[] }) {
  return (
    <div>
      <dt className="mb-2 text-xs text-muted">{label}</dt>
      <dd>
        <ul className="flex flex-wrap gap-2">
          {values.map((value) => (
            <li key={value}>
              <Link
                href={`/?${param}=${encodeURIComponent(value)}`}
                className="inline-block rounded-full border border-border px-3 py-1 text-xs transition-colors hover:border-accent hover:text-accent"
              >
                {value}
              </Link>
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}
