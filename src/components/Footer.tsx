"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 pb-16 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mx-auto flex max-w-4xl flex-col items-center rounded-3xl border border-white/40 bg-white/60 px-8 py-10 text-center shadow-lg shadow-rose-200/30 backdrop-blur-xl"
      >
        <motion.p
          className="font-script text-4xl text-blush-600"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Forever begins with a yes.
        </motion.p>
        <p className="mt-4 text-sm text-gray-500">
          This page was crafted with love, patience, and endless gratitude for
          you.
        </p>
        <div className="mt-6 flex gap-3 text-xs font-medium uppercase tracking-widest text-gray-400">
          <span>Est. 2019</span>
          <span>•</span>
          <span>Us Against The World</span>
        </div>
      </motion.div>
    </footer>
  );
}
