"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { NAME } from "@/data/story";

const REPLY_LINK =
  "https://wa.me/+919315708862?text=" +
  encodeURIComponent("Okay that was actually sweet. Also, you're dead 😂");

export default function Finale({ onReplay }) {
  useEffect(() => {
    const burst = () =>
      confetti({ particleCount: 80, spread: 100, origin: { x: Math.random(), y: 0.5 } });
    burst();
    const t = setInterval(burst, 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className="text-7xl"
      >
        🎄
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-4 text-4xl font-extrabold text-yellow-300"
      >
        Merry Christmas,
      </motion.h1>
      <motion.h1
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, type: "spring" }}
        className="text-6xl font-extrabold"
      >
        {NAME}!
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-6 max-w-xs text-lg text-white/90"
      >
        Go crack that NDA. I believe in you, even when you roast me. 🎖️🇮🇳
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="mt-8 flex flex-col gap-3"
      >
        <a
          href={REPLY_LINK}
          className="rounded-full bg-white px-8 py-3 font-semibold text-red-700 shadow-lg"
        >
          Send me a reply 💬
        </a>
        <button onClick={onReplay} className="text-sm text-white/70 underline">
          Replay 🔁
        </button>
      </motion.div>
    </div>
  );
}