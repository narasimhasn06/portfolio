"use client";

import { useState } from "react";

type Props = { youtubeId?: string; loomId?: string; title: string; thumbnail?: string; minutes?: number };

// Shows a still thumbnail with a play button; the YouTube player only loads after a click.
// Keeps the page fast and cookie-free (youtube-nocookie.com, no scripts until the visitor wants the video).
export default function VideoPlayer({ youtubeId, loomId, title, thumbnail, minutes }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-slate-700">
        <iframe
          src={
            loomId
              ? `https://www.loom.com/embed/${loomId}?autoplay=1&hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true`
              : `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&cc_load_policy=1`
          }
          title={`Video: ${title}`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-slate-700"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbnail ?? (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined)}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg transition group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-slate-900" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
      <span className="absolute bottom-3 left-3 rounded-md bg-slate-900/85 px-2.5 py-1 text-xs font-medium text-white">
        ▶ Narrated walkthrough{minutes ? ` · ${minutes} min` : ""}
      </span>
    </button>
  );
}
