"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCreative, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/pagination";

const memories = [
  {
    title: "The Day We Met",
    description:
      "I still remember the sparkle in your eyes and how the whole room faded the moment you smiled.",
    image: "https://images.unsplash.com/photo-1520854221050-0f4caff449fb"
  },
  {
    title: "Midnight Rooftop",
    description:
      "Wrapped in your favorite sweater, counting the stars and sharing stories that only our hearts could understand.",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce"
  },
  {
    title: "Sunday Morning Ritual",
    description:
      "Coffee, laughter, and our playlist softly playing in the background. Those quiet mornings feel like home.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  },
  {
    title: "The Promise We Made",
    description:
      "On that rainy evening, you held my hand and promised we would always find our way back to each other.",
    image: "https://images.unsplash.com/photo-1520854221050-0f4caff449fb"
  }
];

export function MemoryCarousel() {
  return (
    <section
      id="memories"
      className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-6xl rounded-3xl border border-white/50 bg-white/75 p-10 shadow-lg shadow-rose-200/40 backdrop-blur-xl"
      >
        <motion.h2
          className="mb-6 text-center font-script text-5xl text-blush-600 sm:text-6xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Our Favorite Chapters
        </motion.h2>
        <motion.p
          className="mx-auto mb-12 max-w-2xl text-center text-lg text-gray-600"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Every moment we&apos;ve shared is a soft melody in our story. These
          are a few that still make our hearts flutter.
        </motion.p>

        <Swiper
          modules={[EffectCreative, Pagination]}
          grabCursor
          pagination={{ clickable: true }}
          effect="creative"
          creativeEffect={{
            prev: {
              shadow: true,
              translate: ["-24%", 0, -200]
            },
            next: {
              translate: ["24%", 0, -200]
            }
          }}
          className="pb-12"
        >
          {memories.map((memory) => (
            <SwiperSlide key={memory.title}>
              <motion.div
                className="grid gap-8 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-xl shadow-rose-200/40 sm:grid-cols-2 sm:p-10"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-rose-100 sm:aspect-square">
                  <Image
                    src={`${memory.image}?auto=format&fit=crop&w=900&q=80`}
                    alt={memory.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 80vw, 420px"
                  />
                </div>
                <div className="flex flex-col justify-center space-y-4">
                  <h3 className="text-3xl font-semibold text-gray-800 sm:text-4xl">
                    {memory.title}
                  </h3>
                  <p className="text-lg leading-relaxed text-gray-600">
                    {memory.description}
                  </p>
                  <motion.span
                    className="inline-flex w-fit items-center rounded-full border border-blush-300 bg-white px-4 py-2 text-sm font-medium uppercase tracking-widest text-blush-500"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    Love captured in time
                  </motion.span>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
}
