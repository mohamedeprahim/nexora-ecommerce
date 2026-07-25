"use client";

import { motion } from "framer-motion";

export default function BackgroundAnimation() {
  return (
    <div
      className="
      absolute
      inset-0
      overflow-hidden
      pointer-events-none
      "
    >


      {/* Purple Circle */}

      <motion.div
        className="
        absolute
        top-20
        left-20
        w-72
        h-72
        rounded-full
        bg-purple-500
        blur-3xl
        opacity-20
        dark:opacity-60
        "
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
      />



      {/* Blue Circle */}

      <motion.div
        className="
        absolute
        bottom-20
        right-20
        w-80
        h-80
        rounded-full
        bg-blue-500
        blur-3xl
        opacity-20
        dark:opacity-60
        "
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />




      {/* Pink Circle */}

      <motion.div
        className="
        absolute
        top-1/2
        left-1/2
        w-60
        h-60
        rounded-full
        bg-pink-500
        blur-3xl
        opacity-15
        dark:opacity-50
        "
        animate={{
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
      />


    </div>
  );
}