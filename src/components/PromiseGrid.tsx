"use client";

import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";

const promises = [
  {
    title: "To Listen with My Whole Heart",
    description:
      "I promise to hear not just your words, but the quiet between them. To hold space for your dreams, your fears, your magic.",
    tone: "bg-rose-100/70 border-rose-200/70 text-rose-700"
  },
  {
    title: "To Build a Life That Feels Like Us",
    description:
      "A sanctuary of laughter, midnight snacks, and soft mornings. A place where you are seen, chosen, and celebrated.",
    tone: "bg-indigo-100/60 border-indigo-200/70 text-indigo-700"
  },
  {
    title: "To Grow Through Every Season",
    description:
      "Hand in hand, rain or shine. I will love you in the soft moments and fight for us in the hard ones.",
    tone: "bg-amber-100/60 border-amber-200/70 text-amber-700"
  }
];

const vowSteps = [
  "Hold my hand, close your eyes",
  "Breathe in this moment, it's ours",
  "When you're ready, read the promise below"
];

export function PromiseGrid() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-6xl rounded-3xl border border-white/40 bg-white/60 p-10 shadow-lg shadow-rose-200/40 backdrop-blur-2xl"
      >
        <motion.div
          className="mx-auto mb-10 max-w-3xl text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-script text-5xl text-blush-600 sm:text-6xl">
            My Vows to You
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            These are the promises I want to live every day, to make sure you
            never doubt how deeply you are loved.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {promises.map((promise, index) => (
              <motion.div
                key={promise.title}
                className={twMerge(
                  "rounded-3xl border p-6 shadow-md shadow-rose-100/40",
                  promise.tone
                )}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <h3 className="text-xl font-semibold">{promise.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">
                  {promise.description}
                </p>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="rounded-3xl border border-white/50 bg-white/80 p-8 text-left shadow-md shadow-rose-100/40"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold text-gray-800">
              Before You Read My Question
            </h3>
            <p className="mt-3 text-sm text-gray-600">
              Let&apos;s create a moment that belongs only to us.
            </p>
            <ol className="mt-6 space-y-4 text-sm font-medium text-gray-600">
              {vowSteps.map((step, index) => (
                <motion.li
                  key={step}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3 rounded-full border border-blush-200/70 bg-white/80 px-4 py-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush-500 font-semibold text-white">
                    {index + 1}
                  </span>
                  {step}
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
