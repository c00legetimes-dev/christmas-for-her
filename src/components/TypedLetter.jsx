"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Caveat } from "next/font/google";
import { NAME } from "@/data/story";

const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

const FROM = "Rohan";

const LETTER = `Dear ${NAME},

Merry Christmas! 🎄

We started as two people who never talked in class. Then you pranked your way into my life, and I forgot who you were for five whole minutes. Best mistake ever.

Even after 2.5 years of silence, one text and it felt like no time had passed. That is how I know this friendship is the real thing.

Thank you for pushing me to become a better person. You never made it sound like a lecture. You just made me want to do better.

Now the serious part. This is your last attempt at NDA, and I know what it means to you. I have seen how hard you work, and I am not worried even a little, because you are going to crack it. On the bad days, call me. On the good days, call me. I will be there either way, with zero pranks. (Okay, maybe one tiny one after the result.)

Keep studying, keep believing, and keep roasting me.`;

function FloatingBits() {
  const [bits, setBits] = useState([]);
  useEffect(() => {
    const glyphs = ["💗", "✨", "🌸", "💖", "⭐", "💕"];
    setBits(
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 14,
        duration: 9 + Math.random() * 8,
        delay: -Math.random() * 14,
        glyph: glyphs[i % glyphs.length],
      }))
    );
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes letterfloat {
          0% { transform: translateY(105vh) rotate(0deg); opacity: 0; }
          15% { opacity: .85; }
          100% { transform: translateY(-10vh) rotate(25deg); opacity: 0; }
        }
        @keyframes sealpulse {
          0%,100% { transform: translateX(-50%) scale(1); }
          50% { transform: translateX(-50%) scale(1.12); }
        }
      `}</style>
      {bits.map((b) => (
        <span
          key={b.id}
          className="absolute"
          style={{
            left: `${b.left}%`,
            fontSize: b.size,
            animation: `letterfloat ${b.duration}s linear ${b.delay}s infinite`,
          }}
        >
          {b.glyph}
        </span>
      ))}
    </div>
  );
}

function Envelope({ opened, onOpen }) {
  return (
    <div className="flex flex-col items-center">
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 text-lg text-white/90"
      >
        You have a letter 💌
      </motion.p>

      <motion.div
        onClick={onOpen}
        initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
        animate={
          opened
            ? { scale: 1.05, opacity: 1, rotate: 0 }
            : { scale: 1, opacity: 1, rotate: [0, -2, 2, 0] }
        }
        transition={opened ? { duration: 0.5 } : { duration: 3, repeat: Infinity }}
        className="relative h-48 w-72 cursor-pointer"
        style={{ perspective: 800 }}
      >
        {/* envelope body */}
        <div className="absolute inset-0 overflow-hidden rounded-lg bg-gradient-to-br from-rose-300 to-rose-400 shadow-2xl">
          <div
            className="absolute inset-0 bg-rose-300/80"
            style={{ clipPath: "polygon(0 0, 50% 55%, 0 100%)" }}
          />
          <div
            className="absolute inset-0 bg-rose-300/80"
            style={{ clipPath: "polygon(100% 0, 50% 55%, 100% 100%)" }}
          />
          <div
            className="absolute inset-0 bg-rose-400"
            style={{ clipPath: "polygon(0 100%, 50% 45%, 100% 100%)" }}
          />
        </div>

        {/* flap */}
        <motion.div
          animate={{ rotateX: opened ? 180 : 0 }}
          transition={{ duration: 0.8 }}
          className="absolute left-0 top-0 h-28 w-full bg-rose-500 shadow-md"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transformOrigin: "top",
            backfaceVisibility: "visible",
          }}
        />

        {/* wax seal */}
        <AnimatePresence>
          {!opened && (
            <motion.div
              exit={{ scale: 0, opacity: 0 }}
              className="absolute left-1/2 top-[84px] flex h-12 w-12 items-center justify-center rounded-full bg-red-700 text-xl shadow-lg"
              style={{ animation: "sealpulse 1.6s ease-in-out infinite" }}
            >
              ❤️
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {!opened && (
        <p className={`${hand.className} mt-6 animate-pulse text-2xl text-white/90`}>
          For {NAME} · tap to open
        </p>
      )}
    </div>
  );
}

function Paper({ onNext }) {
  const [count, setCount] = useState(0);
  const boxRef = useRef(null);
  const done = count >= LETTER.length;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setCount((c) => c + 1), 30);
    return () => clearInterval(t);
  }, [done]);

  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [count, done]);

  useEffect(() => {
    if (done) {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#ff8fab", "#ffd166", "#ffffff", "#e63946"],
      });
    }
  }, [done]);

  return (
    <motion.div
      initial={{ y: 120, opacity: 0, scale: 0.85 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ type: "spring", damping: 16, stiffness: 90 }}
      className="relative w-full max-w-md"
    >
      {/* tape */}
      <div className="absolute -top-3 left-6 z-20 h-6 w-16 -rotate-12 bg-yellow-200/80 shadow" />
      <div className="absolute -top-3 right-6 z-20 h-6 w-16 rotate-12 bg-pink-200/80 shadow" />

      {/* corner decorations */}
      <span className="absolute -left-3 -top-5 z-20 text-3xl" style={{ transform: "rotate(-20deg)" }}>🌿</span>
      <span className="absolute -right-3 -top-5 z-20 text-3xl" style={{ transform: "rotate(20deg) scaleX(-1)" }}>🌿</span>
      <span className="absolute -bottom-4 -left-3 z-20 text-3xl">🎀</span>
      <span className="absolute -bottom-4 -right-3 z-20 text-3xl">🔔</span>

      {/* paper */}
      <div className="relative overflow-hidden rounded-2xl border-4 border-double border-rose-300 bg-[#fff8e7] shadow-2xl">
        {/* header ribbon */}
        <div className="bg-gradient-to-r from-red-600 via-rose-500 to-red-600 py-2 text-center text-sm font-bold tracking-widest text-white">
          🎄 MERRY CHRISTMAS 🎄
        </div>

        <div
          ref={boxRef}
          className={`${hand.className} max-h-[58vh] overflow-y-auto px-6 py-4 text-[#4a2c1a]`}
          style={{
            fontSize: 22,
            lineHeight: "32px",
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 31px, #ecdcb8 31px, #ecdcb8 32px)",
            backgroundAttachment: "local",
          }}
        >
          <p className="whitespace-pre-wrap">
            {LETTER.slice(0, count)}
            {!done && <span className="animate-pulse">|</span>}
          </p>

          {done && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="mt-2 text-right"
            >
              <p className="text-xl">Your best friend,</p>
              <p className="text-4xl font-bold text-rose-600">{FROM} 💖</p>
            </motion.div>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-3">
        {!done && (
          <button
            onClick={() => setCount(LETTER.length)}
            className="rounded-full bg-white/20 px-5 py-2 text-sm backdrop-blur"
          >
            Skip typing
          </button>
        )}
        {done && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            onClick={onNext}
            className="rounded-full bg-gradient-to-r from-pink-400 to-rose-500 px-8 py-3 font-semibold text-white shadow-lg active:scale-95"
          >
            One last thing 🎁
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

export default function TypedLetter({ onNext }) {
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.55 } });
    setTimeout(() => setShowLetter(true), 1100);
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pb-28 pt-10">
      <FloatingBits />
      <div className="relative z-10 flex w-full flex-col items-center">
        {!showLetter ? (
          <Envelope opened={opened} onOpen={handleOpen} />
        ) : (
          <Paper onNext={onNext} />
        )}
      </div>
    </div>
  );
}