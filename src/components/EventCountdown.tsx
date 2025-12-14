"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const targetDate = new Date("2024-11-24T19:30:00");

type CountdownState = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

function getCountdown(): CountdownState {
  const now = new Date().getTime();
  const distance = targetDate.getTime() - now;

  if (distance <= 0) {
    return { days: "00", hours: "00", minutes: "00", seconds: "00" };
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0")
  };
}

export function EventCountdown() {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden px-6 pb-12 pt-10 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl rounded-3xl border border-white/50 bg-white/70 p-10 text-center shadow-lg shadow-rose-200/40 backdrop-blur-xl"
      >
        <motion.span
          className="inline-flex rounded-full border border-blush-200/80 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blush-500"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Counting down to our forever
        </motion.span>
        <motion.h3
          className="mt-6 font-script text-4xl text-blush-600 sm:text-5xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          November 24, 7:30 PM
        </motion.h3>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Object.entries(countdown).map(([label, value]) => (
            <motion.div
              key={label}
              className="rounded-2xl border border-white/60 bg-white/90 p-6 shadow-md shadow-rose-100/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="text-3xl font-semibold text-blush-500">
                {value}
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
                {label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
