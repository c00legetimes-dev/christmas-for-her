"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { NAME } from "@/data/story";

const REPLY_LINK =
  "https://wa.me/919315708862?text=" +
  encodeURIComponent("Okay that was actually sweet. Also, you're dead 😂");

const ORNAMENTS = [
  { x: 100, y: 62, r: 5, c: "#ff4d6d", d: 0 },
  { x: 82, y: 92, r: 5, c: "#ffd166", d: 0.4 },
  { x: 120, y: 98, r: 5, c: "#4dc3ff", d: 0.8 },
  { x: 62, y: 130, r: 6, c: "#ff8fab", d: 0.2 },
  { x: 100, y: 128, r: 6, c: "#ffd166", d: 1.0 },
  { x: 140, y: 132, r: 6, c: "#ff4d6d", d: 0.6 },
  { x: 40, y: 182, r: 7, c: "#4dff88", d: 0.5 },
  { x: 78, y: 175, r: 7, c: "#ff4d6d", d: 1.2 },
  { x: 118, y: 180, r: 7, c: "#4dc3ff", d: 0.1 },
  { x: 158, y: 184, r: 7, c: "#ffd166", d: 0.9 },
  { x: 100, y: 195, r: 6, c: "#ff8fab", d: 0.7 },
];

function ChristmasTree() {
  return (
    <svg viewBox="0 0 200 250" className="h-52 w-44 overflow-visible">
      <style>{`
        @keyframes orn { 0%,100% { opacity:.55; } 50% { opacity:1; } }
        @keyframes starglow {
          0%,100% { filter: drop-shadow(0 0 4px #fff3a0); }
          50% { filter: drop-shadow(0 0 14px #ffe066); }
        }
      `}</style>
      <rect x="88" y="208" width="24" height="26" rx="3" fill="#7b4a2b" />
      <polygon points="100,28 42,102 158,102" fill="#1f8a4c" />
      <polygon points="100,66 26,152 174,152" fill="#17803f" />
      <polygon points="100,108 10,212 190,212" fill="#0f6d34" />
      <path d="M58,88 Q100,108 142,88" stroke="#ffd166" strokeWidth="3" fill="none" strokeDasharray="2 5" strokeLinecap="round" />
      <path d="M40,138 Q100,164 160,138" stroke="#ffd166" strokeWidth="3" fill="none" strokeDasharray="2 5" strokeLinecap="round" />
      <path d="M24,196 Q100,226 176,196" stroke="#ffd166" strokeWidth="3" fill="none" strokeDasharray="2 5" strokeLinecap="round" />
      {ORNAMENTS.map((o, i) => (
        <circle
          key={i}
          cx={o.x}
          cy={o.y}
          r={o.r}
          fill={o.c}
          style={{
            animation: `orn 1.8s ease-in-out ${o.d}s infinite`,
            filter: `drop-shadow(0 0 4px ${o.c})`,
          }}
        />
      ))}
      <polygon
        points="100,2 106,18 123,18 109,28 114,44 100,34 86,44 91,28 77,18 94,18"
        fill="#ffe066"
        style={{ animation: "starglow 2s ease-in-out infinite" }}
      />
    </svg>
  );
}

function SantaHat() {
  return (
    <svg
      viewBox="0 0 60 52"
      className="absolute -left-4 -top-8 w-14"
      style={{ transform: "rotate(-18deg)", filter: "drop-shadow(0 2px 2px rgba(0,0,0,.35))" }}
    >
      <path d="M5,44 C8,18 24,6 46,10 C40,20 46,34 55,44 Z" fill="#e63946" />
      <rect x="2" y="39" width="54" height="11" rx="5.5" fill="#ffffff" />
      <circle cx="47" cy="10" r="7" fill="#ffffff" />
    </svg>
  );
}

export default function Finale({ onReplay }) {
  useEffect(() => {
    const burst = () =>
      confetti({
        particleCount: 70,
        spread: 100,
        origin: { x: Math.random(), y: 0.4 },
        colors: ["#ff8fab", "#ffd166", "#ffffff", "#e63946", "#4dff88"],
      });
    burst();
    const t = setInterval(burst, 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-36 pt-16 text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
      >
        <ChristmasTree />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-2 text-3xl font-extrabold text-yellow-300"
      >
        Merry Christmas,
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        className="relative mt-3 inline-block"
      >
        <SantaHat />
        <h1 className="text-6xl font-extrabold">{NAME}!</h1>
      </motion.div>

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
        className="mt-8 flex flex-col items-center gap-3"
      >
        <a
          href={REPLY_LINK}
          className="rounded-full bg-gradient-to-r from-pink-400 to-rose-500 px-8 py-3 font-semibold text-white shadow-lg active:scale-95"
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