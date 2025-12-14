"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export function ProposalCta() {
  const [hasAccepted, setHasAccepted] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [showNoResponse, setShowNoResponse] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const updateSize = () =>
        setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      updateSize();
      window.addEventListener("resize", updateSize);
      return () => window.removeEventListener("resize", updateSize);
    }
  }, []);

  return (
    <section
      id="proposal"
      className="relative overflow-hidden px-6 pb-32 pt-24 sm:px-10 lg:px-16"
    >
      <AnimatePresence>
        {hasAccepted && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Confetti
              width={windowSize.width}
              height={windowSize.height}
              numberOfPieces={500}
              recycle={false}
              colors={[
                "#ff8fa3",
                "#ffd6e0",
                "#c7d2fe",
                "#fcd34d",
                "#fb7185",
                "#f472b6"
              ]}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/50 bg-white/70 p-10 text-center shadow-2xl shadow-rose-200/50 backdrop-blur-xl"
      >
        <motion.span
          className="inline-flex items-center gap-2 rounded-full border border-blush-200/80 bg-white px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blush-500"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Deep breath... it&apos;s happening
        </motion.span>
        <motion.h2
          className="mt-6 font-script text-5xl text-blush-600 sm:text-6xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Will you marry me?
        </motion.h2>
        <motion.p
          className="mx-auto mt-4 max-w-xl text-lg text-gray-600"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          I promise to build a life where you feel adored in every season, where
          we choose each other in every chapter. Let&apos;s turn this love story
          into our forever.
        </motion.p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setHasAccepted(true);
              setShowNoResponse(false);
            }}
            className="inline-flex items-center rounded-full bg-blush-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-blush-500/30 transition hover:bg-blush-600"
          >
            Yes, A Thousand Times Yes!
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNoResponse(true)}
            className="inline-flex items-center rounded-full border border-blush-300 px-6 py-3 text-base font-semibold text-blush-500 transition hover:bg-white"
          >
            I need a moment...
          </motion.button>
        </div>

        <AnimatePresence>
          {hasAccepted && (
            <motion.div
              key="accepted"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 0.2 }}
              className="mt-8 rounded-2xl border border-white/60 bg-white/80 p-6 text-lg text-gray-700"
            >
              You just made all my tomorrows brighter. I can&apos;t wait to call
              you my forever love.
            </motion.div>
          )}
          {showNoResponse && !hasAccepted && (
            <motion.div
              key="hesitation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-8 rounded-2xl border border-amber-200 bg-white/80 p-6 text-base text-amber-600"
            >
              Take all the time you need. I&apos;ll be here, with a ring in one
              hand and our future in the other.
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
