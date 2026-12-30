'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';

interface HeroVideoBackgroundProps {
  /** Optional local path (e.g. "/videos/hero-hospital.mp4") or HTTPS MP4 URL */
  videoSrc?: string;
  posterSrc: string;
  posterAlt: string;
}

export function HeroVideoBackground({
  videoSrc,
  posterSrc,
  posterAlt,
}: HeroVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [canPlayVideo, setCanPlayVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!videoSrc) {
      setCanPlayVideo(false);
      return;
    }

    // Per Design Doc Section 4 & WCAG 2.2: skip autoplay hero video on small mobile & reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 768px)');

    const evaluate = () => {
      setCanPlayVideo(!motionQuery.matches && desktopQuery.matches);
    };

    evaluate();
    motionQuery.addEventListener('change', evaluate);
    desktopQuery.addEventListener('change', evaluate);
    return () => {
      motionQuery.removeEventListener('change', evaluate);
      desktopQuery.removeEventListener('change', evaluate);
    };
  }, [videoSrc]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => setVideoFailed(true));
      setIsPaused(false);
    } else {
      el.pause();
      setIsPaused(true);
    }
  };

  const showVideo = Boolean(videoSrc) && canPlayVideo && !videoFailed;

  return (
    <>
      {/* Always-present fallback / poster image for fast LCP & graceful fallback */}
      <Image
        src={posterSrc}
        alt={posterAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {showVideo && (
        <>
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={posterSrc}
            aria-hidden="true"
            onCanPlay={() => setIsReady(true)}
            onError={() => setVideoFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
              isReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>

          {/* WCAG 2.2.2 Pause/Play control for auto-playing hero video */}
          {isReady && (
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={
                isPaused ? 'Play background video' : 'Pause background video'
              }
              className="absolute right-4 bottom-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-[#0d1924]/55 text-white backdrop-blur-[2px] transition-colors hover:bg-[#0d1924]/80 cursor-pointer"
            >
              {isPaused ? (
                <Play className="h-4 w-4 ml-0.5" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </>
      )}
    </>
  );
}
