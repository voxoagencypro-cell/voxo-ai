"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

type SoloSoundContextValue = {
  registerMutedOthers: (video: HTMLVideoElement) => void;
};

const SoloSoundContext = createContext<SoloSoundContextValue | null>(null);

export function SoloSoundProvider({ children }: { children: ReactNode }) {
  const registerMutedOthers = useCallback((video: HTMLVideoElement) => {
    if (video.muted || video.paused) return;
    const doc = video.ownerDocument ?? document;
    doc.querySelectorAll("video").forEach((other) => {
      if (other !== video && !other.muted) {
        other.muted = true;
      }
    });
  }, []);

  const value = useMemo(
    () => ({ registerMutedOthers }),
    [registerMutedOthers],
  );

  return (
    <SoloSoundContext.Provider value={value}>
      {children}
    </SoloSoundContext.Provider>
  );
}

export function useSoloSound() {
  const ctx = useContext(SoloSoundContext);
  if (!ctx) {
    throw new Error("useSoloSound must be used within SoloSoundProvider");
  }
  return ctx;
}