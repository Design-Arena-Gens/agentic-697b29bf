 "use client";

import { motion } from "framer-motion";
import Image from "next/image";

const heroPhotos = [
  "https://images.unsplash.com/photo-1529634898388-78bbc470735c",
  "https://images.unsplash.com/photo-1516822003754-cca485356ecb",
  "https://images.unsplash.com/photo-1499393076639-3ccb1d79505f"
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-32 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-6xl rounded-3xl border border-white/40 bg-white/70 p-8 backdrop-blur-xl sm:p-12"
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <motion.p
              className="inline-flex rounded-full border border-blush-200/80 bg-blush-100/70 px-4 py-1 text-sm font-medium text-blush-600"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              24th November • Under the fairy lights
            </motion.p>
            <motion.h1
              className="font-script text-5xl text-blush-600 sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
            >
              My Promise, Forever
            </motion.h1>
            <motion.p
              className="max-w-xl text-lg leading-relaxed text-gray-600"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              From the first time our paths crossed, every moment has felt like
              part of a precious story. Tonight, I have one question that will
              turn our shared dreams into our forever.
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <a
                href="#proposal"
                className="inline-flex items-center rounded-full bg-blush-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blush-500/30 transition hover:bg-blush-600"
              >
                Will You Say Yes?
              </a>
              <a
                href="#memories"
                className="inline-flex items-center rounded-full border border-blush-300 px-6 py-3 text-sm font-semibold text-blush-500 transition hover:bg-white"
              >
                Relive Our Memories
              </a>
            </motion.div>
          </div>
          <div className="relative grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-t from-blush-200/60 via-white to-transparent blur-3xl" />
            {heroPhotos.map((src, index) => (
              <motion.div
                key={src}
                className="relative aspect-[3/5] overflow-hidden rounded-[2rem] border border-white/40 shadow-lg shadow-rose-200/60"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.15 }}
              >
                <Image
                  src={`${src}?auto=format&fit=crop&w=600&q=80`}
                  alt="Our precious memory"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 30vw, 240px"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <motion.span
                  className="absolute bottom-4 left-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + index * 0.18 }}
                >
                  {["Our first laugh", "That rainy walk", "The quiet promise"][
                    index
                  ]}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
