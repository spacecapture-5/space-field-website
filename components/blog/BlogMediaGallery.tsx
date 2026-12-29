'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { Images, Maximize2, X } from 'lucide-react';
import type { BlogMediaCollection, BlogMediaItem } from '@/lib/blog-data';

export default function BlogMediaGallery({ media }: { media: BlogMediaCollection }) {
  const [activeImage, setActiveImage] = useState<BlogMediaItem | null>(null);
  const closeLightbox = useCallback(() => setActiveImage(null), []);

  useEffect(() => {
    if (!activeImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeImage, closeLightbox]);

  return (
    <section className="mt-14 border-t border-slate-100 pt-10" aria-labelledby="post-media-heading">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Images className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="post-media-heading" className="text-2xl font-bold text-slate-900">
            {media.title}
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">{media.description}</p>
        </div>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2">
        {media.items.map((item, index) => {
          const isWide = item.type === 'video' || index === 0;
          return (
            <figure
              key={`${item.type}-${item.src}`}
              className={`overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 ${isWide ? 'md:col-span-2' : ''}`}
            >
              {item.type === 'video' ? (
                <div className="relative aspect-video w-full bg-slate-950">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={item.poster}
                    aria-label={item.alt}
                    className="h-full w-full object-contain"
                  >
                    <source src={item.src} type={item.src.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
                  </video>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveImage(item)}
                  aria-label={`Enlarge image: ${item.alt}`}
                  className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-slate-100"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={isWide ? '(max-width: 900px) 100vw, 850px' : '(max-width: 768px) 100vw, 420px'}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/70 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {isWide && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/70 px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Images className="h-3 w-3" aria-hidden="true" /> Visual guide
                    </span>
                  )}
                </button>
              )}
              <figcaption className="px-4 py-3 text-sm leading-6 text-slate-600">{item.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image preview"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-900">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-sm leading-6 text-slate-200">{activeImage.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
