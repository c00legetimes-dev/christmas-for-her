"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { NAME } from "@/data/story";
import { startMusic } from "@/lib/music";

export default function GiftIntro({ onOpen }) {
  const [step, setStep] = useState(0); // 0 closed, 1 fake prize, 2 real

  const handleTap = () => {
    if (step === 0) {
      startMusic();
      setStep(1);
      setTimeout(() => {
        setStep(2);
        confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
      }, 2500);
    }
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="a" exit={{ opacity: 0 }} className="flex flex-col items-center">
            <p className="mb-6 text-lg text-white/80">A message for {NAME} 💌</p>
            <motion.button
              onClick={handleTap}
              animate={{ rotate: [0, -6, 6, -6, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, repeatDelay: 1 }}
              className="text-9xl"
            >
              🎁
            </motion.button>
            <p className="mt-6 animate-pulse text-sm text-white/70">Tap to open your gift</p>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="b" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <p className="text-5xl">🧾</p>
            <h2 className="mt-4 text-2xl font-bold">Congratulations!</h2>
            <p className="mt-2 text-white/80">You won a 5% discount coupon on a product that doesn&apos;t exist.</p>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="c" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-5xl">😂</p>
            <h2 className="mt-4 text-3xl font-bold">Just kidding, {NAME}!</h2>
            <p className="mt-2 text-white/80">Your real gift is a little story of us.</p>
            <button
              onClick={onOpen}
              className="mt-8 rounded-full bg-white px-8 py-3 font-semibold text-red-700 shadow-lg active:scale-95"
            >
              Open my story ✨
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}