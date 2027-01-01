"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export interface UpdateSlideItem {
  slug: string;
  title: string;
  excerpt?: string;
  author?: string;
  category?: string;
  date?: string;
  readTime?: string;
  tag?: string;
  image?: string; // e.g. "/images/article-1.jpg"
}

interface SwipableUpdatesCarouselProps {
  id: string;
  heading: string;
  subtitle: string;
  viewAllHref: string;
  viewAllLabel: string;
  hrefPrefix?: string;
  items: UpdateSlideItem[];
  emptyMessage?: string;
}

export function SwipableUpdatesCarousel({
  id,
  heading,
  subtitle,
  viewAllHref,
  viewAllLabel,
  hrefPrefix = "/articles",
  items,
  emptyMessage = "No updates available yet.",
}: SwipableUpdatesCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const scrollBySlide = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.85, 320);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) dragState.current.moved = true;
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  return (
    <section aria-labelledby={id} className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            {subtitle}
          </p>
          <h2 id={id} className="mt-1 font-serif text-3xl font-bold text-black">
            {heading}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBySlide("prev")}
            aria-label={`Previous ${heading}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-sm font-semibold text-black transition hover:border-black hover:bg-neutral-50"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollBySlide("next")}
            aria-label={`Next ${heading}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-sm font-semibold text-black transition hover:border-black hover:bg-neutral-50"
          >
            →
          </button>
          <Link
            href={viewAllHref}
            className="ml-2 rounded-full bg-black px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-emerald-700"
          >
            {viewAllLabel}
          </Link>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="rounded-2xl border border-neutral-200 bg-white/80 p-6 text-sm text-neutral-600">
          {emptyMessage}
        </p>
      ) : (
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          onPointerLeave={stopDragging}
          className={`flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`${hrefPrefix}/${item.slug}`}
              onClick={(e) => {
                if (dragState.current.moved) {
                  e.preventDefault();
                  dragState.current.moved = false;
                }
              }}
              className="group flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-neutral-200 bg-white/90 p-6 shadow-[0_12px_32px_-8px_rgba(10,10,10,0.08)] transition duration-300 hover:-translate-y-1 hover:border-emerald-700 hover:bg-white hover:shadow-xl sm:w-[48%] lg:w-[32%]"
            >
              {item.image && (
  <div className="mb-4 h-44 w-full overflow-hidden rounded-xl bg-neutral-100">
    <img
      src={item.image}
      alt={item.title}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
  </div>
)}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  <span>{item.tag || item.category || "Update"}</span>
                  {item.date && <span className="text-neutral-500">{item.date}</span>}
                </div>

                <h3 className="font-serif text-xl font-bold leading-snug text-black transition-colors group-hover:text-emerald-700">
                  {item.title}
                </h3>

                {item.excerpt && (
                  <p className="line-clamp-3 text-sm leading-relaxed text-neutral-600">
                    {item.excerpt}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs text-neutral-500">
                <span>
                  {item.author ? `By ${item.author}` : "Frontiers Desk"}
                  {item.readTime ? ` • ${item.readTime}` : ""}
                </span>
                <span className="font-semibold text-emerald-700 transition-transform group-hover:translate-x-1">
                  Read →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}