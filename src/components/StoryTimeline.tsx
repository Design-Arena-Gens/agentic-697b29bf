"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    date: "April 2019",
    title: "When We First Met",
    description:
      "A random elevator ride turned into the sweetest conversation. I knew then that destiny was smiling.",
    icon: "🕊️"
  },
  {
    date: "December 2019",
    title: "Our First Trip",
    description:
      "We missed our train, survived on midnight pancakes, and laughed until dawn. The moment I fell in love.",
    icon: "🚂"
  },
  {
    date: "June 2021",
    title: "Building Our Nest",
    description:
      "Designing our dream home Pinterest board, planning the life we kept whispering about.",
    icon: "🏡"
  },
  {
    date: "November 2024",
    title: "A Promise Forever",
    description:
      "Every step has led us here. I’m ready to hold your heart and your hand, today and always.",
    icon: "💍"
  }
];

export function StoryTimeline() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-6xl rounded-3xl border border-white/40 bg-white/60 p-10 shadow-lg shadow-rose-200/30 backdrop-blur-2xl"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <motion.h2
            className="font-script text-5xl text-blush-600 sm:text-6xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Our Journey So Far
          </motion.h2>
          <motion.p
            className="mt-4 text-lg text-gray-600"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Together we&apos;ve collected golden moments, each one a promise
            that our best days are yet to come.
          </motion.p>
        </div>

        <div className="relative">
          <div className="absolute left-10 top-0 hidden h-full w-px bg-gradient-to-b from-blush-300 via-blush-200 to-transparent sm:block" />
          <div className="space-y-10">
            {timeline.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative grid gap-4 rounded-2xl border border-white/40 bg-white/70 p-6 shadow-md shadow-rose-200/30 sm:grid-cols-[200px_1fr]"
              >
                <div className="flex items-center justify-between sm:flex-col sm:items-start sm:space-y-0">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blush-200/80 bg-white px-4 py-2 text-sm font-semibold text-blush-500">
                    <span>{step.icon}</span>
                    {step.date}
                  </span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-gray-800">
                    {step.title}
                  </h3>
                  <p className="text-base leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
