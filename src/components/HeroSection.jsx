import React from 'react';

import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 via-purple-800 to-black text-white text-center px-6">
      <motion.img
       
        className="w-32 md:w-40 lg:w-48 mb-6"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      <motion.h1
        className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        Scaling Ethereum with Next-Gen Performance
      </motion.h1>

      <motion.p
        className="mt-4 max-w-2xl text-base md:text-lg text-gray-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        Monad Labs is building the fastest EVM-compatible blockchain with parallel execution, low latency, and full composability.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 1 }}
        className="mt-10"
      >
        <a
          href="#founders"
          className="inline-block bg-white text-purple-800 font-semibold px-6 py-3 rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition"
        >
          Meet the Team
        </a>
      </motion.div>

      {/* Subtle glow effect */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] bg-purple-500 opacity-20 blur-3xl rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
    </section>
  );
};

export default HeroSection;
