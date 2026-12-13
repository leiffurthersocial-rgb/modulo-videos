"use client";

import { useEffect, useMemo, useState } from "react";
import type { Video } from "@/data/videos";
import { FilterGroup } from "@/components/filter-group";
import { VideoCard } from "@/components/video-card";

type Props = {
  videos: Video[];
  tags: string[];
  tools: string[];
};

export function VideoLibrary({ videos, tags, tools }: Props) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [tool, setTool] = useState<string | null>(null);

  // Read filters from the URL (e.g. /?tag=abstract) so filtered views can be linked to.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
    setTag(params.get("tag"));
    setTool(params.get("tool"));
  }, []);

  // Keep the URL in sync without adding history entries.
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (tag) params.set("tag", tag);
    if (tool) params.set("tool", tool);
    const search = params.toString();
    const url = `${window.location.pathname}${search ? `?${search}` : ""}`;
    if (url !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(window.history.state, "", url);
    }
  }, [query, tag, tool]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter(
      (v) =>
        (!q || v.title.toLowerCase().includes(q)) &&
        (!tag || v.tags.includes(tag)) &&
        (!tool || v.tools.includes(tool)),
    );
  }, [videos, query, tag, tool]);

  if (videos.length === 0) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center rounded-xl border border-dashed border-border">
        <p className="text-sm text-muted">No videos yet. Coming soon.</p>
      </div>
    );
  }

  const hasFilters = Boolean(query || tag || tool);

  function clearAll() {
    setQuery("");
    setTag(null);
    setTool(null);
  }

  return (
    <section aria-label="Video library">
      <div className="mb-10 space-y-4">
        <div className="relative max-w-sm">
          <label htmlFor="search" className="sr-only">
            Search videos by title
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title"
            autoComplete="off"
            className="w-full rounded-full border border-border bg-transparent py-2 pl-9 pr-4 text-sm placeholder:text-muted focus:border-fg focus:outline-none"
          />
        </div>
        <FilterGroup label="Tools" options={tools} selected={tool} onSelect={setTool} />
        <FilterGroup label="Tags" options={tags} selected={tag} onSelect={setTag} />
      </div>

      <p className="mb-4 flex items-center gap-3 text-xs text-muted">
        <span aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "video" : "videos"}
        </span>
        {hasFilters && (
          <button type="button" onClick={clearAll} className="underline underline-offset-4 hover:text-fg">
            Clear filters
          </button>
        )}
      </p>

      {filtered.length > 0 ? (
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video) => (
            <li key={video.slug}>
              <VideoCard video={video} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-sm text-muted">No videos match your filters.</p>
      )}
    </section>
  );
}
