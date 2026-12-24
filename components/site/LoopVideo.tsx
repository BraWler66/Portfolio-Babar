"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

/**
 * A silent looping video that plays while it is on screen, with no player buttons.
 * The buttons appear only if the visitor asked for less motion or the browser blocks autoplay.
 */
export default function LoopVideo(props: VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true; // browsers only autoplay silent video
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        video.play().catch((error: DOMException) => {
          if (error.name === "NotAllowedError") video.controls = true;
        });
      },
      { threshold: 0.25 },
    );
    watcher.observe(video);
    return () => watcher.disconnect();
  }, []);

  return <video ref={ref} muted loop playsInline preload="none" disablePictureInPicture {...props} />;
}
