"use client";

import { motion } from "framer-motion";

const highlights = [
  {
    label: "1,987",
    sublabel: "Days of us",
    detail: "every sunrise sweeter than the last"
  },
  {
    label: "6,421",
    sublabel: "Texts that say I love you",
    detail: "and every single one meant"
  },
  {
    label: "∞",
    sublabel: "Reasons I choose you",
    detail: "today, tomorrow, always"
  }
];

export function LoveLetter() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl rounded-3xl border border-white/40 bg-white/70 p-10 text-center shadow-lg shadow-rose-200/40 backdrop-blur-xl"
      >
        <motion.h2
          className="mb-6 font-script text-5xl text-blush-600 sm:text-6xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          A Letter From My Heart
        </motion.h2>
        <motion.p
          className="mx-auto max-w-3xl whitespace-pre-line text-lg leading-relaxed text-gray-600"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {`My love,\n\nYou are the softness the world forgot to hold. You are the echo in every song that makes my heart quiet down to listen. With you, ordinary moments become keepsakes and quiet nights feel like fireworks. I don't just love you—I cherish the life we grow each day.`}
        </motion.p>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              className="rounded-2xl border border-white/60 bg-white/90 p-6 shadow-md shadow-rose-100/60"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <div className="text-4xl font-semibold text-blush-500">
                {item.label}
              </div>
              <div className="mt-2 text-sm font-semibold uppercase tracking-widest text-gray-500">
                {item.sublabel}
              </div>
              <p className="mt-3 text-sm text-gray-500">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
