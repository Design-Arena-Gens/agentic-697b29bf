"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const tracks = [
  {
    title: "Piano Love Letters",
    artist: "Noah Avery",
    url: "https://cdn.pixabay.com/download/audio/2023/01/03/audio_1ccd562e96.mp3?filename=for-love-132793.mp3"
  },
  {
    title: "Midnight Promises",
    artist: "Holly Moore",
    url: "https://cdn.pixabay.com/download/audio/2023/03/14/audio_1f3db7ed2b.mp3?filename=beautiful-melody-140748.mp3"
  }
];

export function FloatingAudioPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      void audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => {
      setCurrentTrack((prev) => (prev + 1) % tracks.length);
      setIsPlaying(true);
    };
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src={tracks[currentTrack]?.url}
        preload="metadata"
        loop={false}
      />
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-3">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="w-72 rounded-3xl border border-white/60 bg-white/90 p-5 shadow-lg shadow-rose-200/40 backdrop-blur-lg"
            >
              <div className="text-xs font-semibold uppercase tracking-widest text-blush-400">
                Tonight&apos;s Mix
              </div>
              <div className="mt-2 text-base font-semibold text-gray-700">
                {tracks[currentTrack]?.title}
              </div>
              <div className="text-sm text-gray-500">
                {tracks[currentTrack]?.artist}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button
                  className="rounded-full border border-blush-200 px-4 py-2 text-sm font-semibold text-blush-500 transition hover:bg-blush-50"
                  onClick={() => {
                    setCurrentTrack((prev) =>
                      prev === 0 ? tracks.length - 1 : prev - 1
                    );
                    setIsPlaying(true);
                  }}
                >
                  Prev
                </button>
                <button
                  className="rounded-full bg-blush-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blush-400/40 transition hover:bg-blush-600"
                  onClick={() => setIsPlaying((prev) => !prev)}
                >
                  {isPlaying ? "Pause" : "Play"}
                </button>
                <button
                  className="rounded-full border border-blush-200 px-4 py-2 text-sm font-semibold text-blush-500 transition hover:bg-blush-50"
                  onClick={() => {
                    setCurrentTrack((prev) => (prev + 1) % tracks.length);
                    setIsPlaying(true);
                  }}
                >
                  Next
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex items-center gap-3 rounded-full bg-white/90 px-5 py-3 text-sm font-semibold text-blush-500 shadow-lg shadow-rose-200/60 backdrop-blur"
        >
          <span>{isOpen ? "Hide Music" : "Play Our Song"}</span>
          <span>{isPlaying ? "♪" : "♡"}</span>
        </motion.button>
      </div>
    </>
  );
}
