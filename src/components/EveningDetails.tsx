"use client";

import { motion } from "framer-motion";

const details = [
  {
    title: "Dress Code",
    description: "Soft pastels & your brightest smile",
    icon: "👗"
  },
  {
    title: "Playlist",
    description: "Our songs from the past five years",
    icon: "🎶"
  },
  {
    title: "Location",
    description: "The terrace where we said 'someday'",
    icon: "📍"
  },
  {
    title: "After We Say Yes",
    description: "Champagne, fireworks, and dancing till sunrise",
    icon: "🥂"
  }
];

export function EveningDetails() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-6xl rounded-3xl border border-white/40 bg-white/65 p-10 shadow-lg shadow-rose-200/40 backdrop-blur-2xl"
      >
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-script text-5xl text-blush-600 sm:text-6xl">
            Tonight&apos;s Little Secrets
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Here&apos;s everything I planned so this evening feels like the
            moment you deserve.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((detail, index) => (
            <motion.div
              key={detail.title}
              className="rounded-3xl border border-white/60 bg-white/80 p-6 text-center shadow-md shadow-rose-100/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blush-100 text-2xl text-blush-500">
                {detail.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-gray-800">
                {detail.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{detail.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
