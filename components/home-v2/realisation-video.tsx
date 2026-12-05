"use client";

import { useEffect, useRef, useState } from "react";
import type { RealisationFormat } from "@/lib/realisations";
import { useSoloSound } from "./solo-sound";

const FORMAT_CLASS: Record<RealisationFormat, string> = {
  "9:16": "vxh-video-frame--916",
  "4:5": "vxh-video-frame--45",
  "16:9": "vxh-video-frame--169",
};

export function RealisationVideo({
  src,
  poster,
  format,
  hasAudio,
  className = "",
}: {
  src: string;
  poster: string;
  format: RealisationFormat;
  hasAudio: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { registerMutedOthers } = useSoloSound();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void el.play().catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const onSolo = () => {
    const el = videoRef.current;
    if (el) registerMutedOthers(el);
  };

  return (
    <div
      className={`vxh-video-frame ${FORMAT_CLASS[format]} ${className}`.trim()}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        controls={hasAudio}
        autoPlay={!reducedMotion}
        className="vxh-video-el"
        onPlay={onSolo}
        onVolumeChange={onSolo}
      />
    </div>
  );
}