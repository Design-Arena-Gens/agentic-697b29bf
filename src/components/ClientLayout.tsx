"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

function Firefly() {
  return (
    <motion.span
      className="absolute h-1.5 w-1.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.5)]"
      animate={{
        x: ["0%", "120%", "80%", "-40%", "0%"],
        y: ["0%", "40%", "120%", "80%", "0%"],
        opacity: [0, 1, 0.8, 1, 0],
        scale: [0.8, 1.1, 0.9, 1.2, 0.85]
      }}
      transition={{
        duration: 14,
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 4
      }}
    />
  );
}

function FireflyField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 12 }).map((_, index) => (
        <Firefly key={index} />
      ))}
    </div>
  );
}

function LoveLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
        className="relative flex h-28 w-28 items-center justify-center"
      >
        <div className="absolute inset-0 rounded-full bg-rose-200/40 blur-2xl" />
        <motion.div
          className="absolute inset-4 rounded-full border-2 border-rose-300/80"
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 2.3,
            repeat: Infinity
          }}
        />
        <motion.span
          className="font-script text-4xl text-blush-500"
          animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          ♥
        </motion.span>
      </motion.div>
    </div>
  );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isClientReady, setIsClientReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsClientReady(true), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatePresence>{!isClientReady && <LoveLoader />}</AnimatePresence>
      <FireflyField />
      <main className="relative z-10">{children}</main>
    </div>
  );
}
