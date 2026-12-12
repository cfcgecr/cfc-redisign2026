"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { SectionBackdrop, SectionHeader } from "./PageShell";
import EventCard from "./EventCard";
import { getAllEventsReversed } from "@/utils/eventHelpers";

const allEvents = getAllEventsReversed();
const loopEvents = [...allEvents, ...allEvents];
const SPEED_PX_PER_SEC = 75;

function wrapScroll(value: number, loopWidth: number): number {
  if (loopWidth <= 0) return 0;
  return ((value % loopWidth) + loopWidth) % loopWidth;
}

function MegaphoneDecoration() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-16 h-16 lg:w-20 lg:h-20 drop-shadow-md"
      aria-hidden="true"
    >
      <path
        d="M20 42L64 20V66L20 44V42Z"
        fill="url(#mega-grad)"
        stroke="#1D63ED"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="14" y="39" width="10" height="10" rx="3" fill="#60A5FA" />
      <path
        d="M32 50L38 70H28L24 50"
        fill="#3B82F6"
        stroke="#1D4ED8"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M72 34L82 28M74 44H86M72 54L82 60"
        stroke="#1D63ED"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="mega-grad"
          x1="20"
          y1="20"
          x2="64"
          y2="66"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#93C5FD" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LatestEvents() {
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef({ step: 324, loopWidth: allEvents.length * 324 });
  const scrollPosRef = useRef(0);
  const tweenRafRef = useRef<number | null>(null);
  const isTweeningRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const dragState = useRef({
    pointerDown: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });

  // Measure card step & loopWidth only on mount/resize to avoid 60fps layout thrashing
  const measureMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.children[0] as HTMLElement | undefined;
    const secondCard = track.children[1] as HTMLElement | undefined;
    const secondSetStart = track.children[allEvents.length] as
      | HTMLElement
      | undefined;

    const step =
      firstCard && secondCard
        ? secondCard.offsetLeft - firstCard.offsetLeft
        : 324;
    const loopWidth =
      firstCard && secondSetStart
        ? secondSetStart.offsetLeft - firstCard.offsetLeft
        : allEvents.length * step;

    metricsRef.current = { step, loopWidth };
  }, []);

  const syncActiveDot = useCallback((scrollLeft: number) => {
    const { step, loopWidth } = metricsRef.current;
    if (step <= 0 || loopWidth <= 0) return;
    const normalized = wrapScroll(scrollLeft, loopWidth);
    const idx = Math.round(normalized / step) % allEvents.length;
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  }, []);

  useEffect(() => {
    if (showAll) return;
    measureMetrics();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measureMetrics);
    observer.observe(track);
    return () => observer.disconnect();
  }, [showAll, measureMetrics]);

  // Sync manual touch swipe / native scroll
  const handleNativeScroll = useCallback(() => {
    if (isProgrammaticScrollRef.current) {
      isProgrammaticScrollRef.current = false;
      return;
    }
    const track = trackRef.current;
    if (!track || showAll) return;
    const { loopWidth } = metricsRef.current;
    if (loopWidth > 0 && track.scrollLeft >= loopWidth) {
      const wrapped = wrapScroll(track.scrollLeft, loopWidth);
      isProgrammaticScrollRef.current = true;
      track.scrollLeft = wrapped;
      scrollPosRef.current = wrapped;
    } else {
      scrollPosRef.current = track.scrollLeft;
    }
    syncActiveDot(scrollPosRef.current);
  }, [showAll, syncActiveDot]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || showAll) return;
    track.addEventListener("scroll", handleNativeScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleNativeScroll);
  }, [handleNativeScroll, showAll]);

  // Continuous infinite requestAnimationFrame horizontal scroll (right-to-left)
  useEffect(() => {
    if (showAll || isPaused || isDragging) return;
    const track = trackRef.current;
    if (!track) return;

    scrollPosRef.current = track.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isTweeningRef.current && trackRef.current) {
        const { loopWidth } = metricsRef.current;
        const nextPos = wrapScroll(
          scrollPosRef.current + SPEED_PX_PER_SEC * dt,
          loopWidth
        );
        scrollPosRef.current = nextPos;
        isProgrammaticScrollRef.current = true;
        trackRef.current.scrollLeft = nextPos;
        syncActiveDot(nextPos);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [showAll, isPaused, isDragging, syncActiveDot]);

  // Cancel any active tween on unmount
  useEffect(() => {
    return () => {
      if (tweenRafRef.current !== null) {
        cancelAnimationFrame(tweenRafRef.current);
      }
    };
  }, []);

  // Smooth rAF tween for arrow buttons & dot clicks
  const tweenBy = (delta: number) => {
    const track = trackRef.current;
    if (!track) return;
    const { loopWidth } = metricsRef.current;
    if (loopWidth <= 0) return;

    if (tweenRafRef.current !== null) {
      cancelAnimationFrame(tweenRafRef.current);
    }

    const startPos = track.scrollLeft;
    const duration = 340;
    const startTime = performance.now();
    isTweeningRef.current = true;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextPos = wrapScroll(startPos + delta * eased, loopWidth);

      scrollPosRef.current = nextPos;
      if (trackRef.current) {
        isProgrammaticScrollRef.current = true;
        trackRef.current.scrollLeft = nextPos;
      }
      syncActiveDot(nextPos);

      if (progress < 1) {
        tweenRafRef.current = requestAnimationFrame(animate);
      } else {
        isTweeningRef.current = false;
        tweenRafRef.current = null;
      }
    };

    tweenRafRef.current = requestAnimationFrame(animate);
  };

  const slideBy = (direction: 1 | -1) => {
    tweenBy(direction * metricsRef.current.step);
  };

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const { step, loopWidth } = metricsRef.current;
    const current = wrapScroll(track.scrollLeft, loopWidth);
    const target = index * step;
    let delta = target - current;
    if (delta > loopWidth / 2) delta -= loopWidth;
    if (delta < -loopWidth / 2) delta += loopWidth;
    tweenBy(delta);
  };

  // Mouse drag support with seamless infinite wrap
  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    if (tweenRafRef.current !== null) {
      cancelAnimationFrame(tweenRafRef.current);
      isTweeningRef.current = false;
    }
    dragState.current = {
      pointerDown: true,
      startX: e.pageX,
      startScrollLeft: track.scrollLeft,
      didDrag: false,
    };
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.pointerDown) return;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.didDrag = true;
      setIsDragging(true);
    }
    if (dragState.current.didDrag) {
      e.preventDefault();
      const { loopWidth } = metricsRef.current;
      const wrapped = wrapScroll(
        dragState.current.startScrollLeft - dx,
        loopWidth
      );
      scrollPosRef.current = wrapped;
      isProgrammaticScrollRef.current = true;
      track.scrollLeft = wrapped;
      syncActiveDot(wrapped);
    }
  };

  const endMouseDrag = () => {
    if (trackRef.current) {
      scrollPosRef.current = trackRef.current.scrollLeft;
    }
    dragState.current.pointerDown = false;
    setIsDragging(false);
    setTimeout(() => {
      dragState.current.didDrag = false;
    }, 0);
  };

  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.current.didDrag) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.didDrag = false;
    }
  };

  return (
    <SectionBackdrop className="w-full py-16 sm:py-20">
      <SectionHeader
        eyebrow="Our Activities"
        titlePrefix="Recent"
        titleAccent="Events"
        rightDecoration={<MegaphoneDecoration />}
      />

      {!showAll ? (
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Left / Right Circular Navigation Buttons */}
          <button
            type="button"
            onClick={() => slideBy(-1)}
            aria-label="Scroll events left"
            className="hidden sm:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-blue-100 shadow-card items-center justify-center text-[#0A1A3C] hover:text-[#1D63ED] hover:scale-105 transition-all"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => slideBy(1)}
            aria-label="Scroll events right"
            className="hidden sm:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-blue-100 shadow-card items-center justify-center text-[#0A1A3C] hover:text-[#1D63ED] hover:scale-105 transition-all"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>

          {/* Infinite Horizontal Track */}
          <div
            ref={trackRef}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={endMouseDrag}
            onMouseLeave={endMouseDrag}
            onClickCapture={onClickCapture}
            className={`no-scrollbar flex flex-nowrap gap-6 overflow-x-auto pb-4 px-1 select-none touch-pan-x scroll-auto ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {loopEvents.map((event, idx) => (
              <div
                key={`${event.id}-${idx}`}
                className="shrink-0 w-[275px] sm:w-[295px] md:w-[300px]"
              >
                <EventCard event={event} />
              </div>
            ))}
          </div>

          {/* Mobile Controls + Pagination Dots */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              aria-label="Previous event"
              className="sm:hidden w-9 h-9 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center text-[#0A1A3C]"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2">
              {allEvents.map((ev, idx) => (
                <button
                  key={ev.id}
                  type="button"
                  aria-label={`Go to event ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === idx
                      ? "w-7 bg-[#1D63ED]"
                      : "w-2.5 bg-blue-200 hover:bg-blue-300"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => slideBy(1)}
              aria-label="Next event"
              className="sm:hidden w-9 h-9 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center text-[#0A1A3C]"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}

      {/* Action Buttons Below */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="cfc-btn-blue px-7 py-3 rounded-full text-sm sm:text-base font-bold inline-flex items-center gap-2 shadow-pill"
        >
          <span>{showAll ? "Show Slider" : "Show More"}</span>
          <FiArrowRight className="w-4 h-4" />
        </button>

        <Link
          href="/events"
          className="px-6 py-3 rounded-full text-sm sm:text-base font-bold bg-white text-[#0A1A3C] border border-blue-100 shadow-card hover:bg-blue-50/70 transition-all inline-flex items-center gap-2"
        >
          <span>View All Events</span>
          <FiArrowRight className="w-4 h-4 text-[#1D63ED]" />
        </Link>
      </div>
    </SectionBackdrop>
  );
}

export default LatestEvents;
