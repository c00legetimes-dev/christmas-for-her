"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

const CARDS = [
  { emoji: "☕", prize: "One free coffee date (I'll pay... probably)" },
  { emoji: "💌", prize: "One emergency vent session, any time, any hour" },
  { emoji: "📚", prize: "Daily 'you've got this' pep talk until NDA results" },
  { emoji: "🎖️", prize: "Your name on the NDA merit list. Manifesting." },
];

function ScratchCard({ emoji, prize }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#c9c9c9";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#666";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch here ✨", c.width / 2, c.height / 2 + 6);
  }, []);

  const scratch = (e) => {
    if (!drawing.current || done) return;
    const c = canvasRef.current;
    const rect = c.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (c.width / rect.width);
    const y = (e.clientY - rect.top) * (c.height / rect.height);
    const ctx = c.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
  };

  const check = () => {
    drawing.current = false;
    const c = canvasRef.current;
    const data = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 16) {
      total++;
      if (data[i] === 0) cleared++;
    }
    if (cleared / total > 0.45) {
      setDone(true);
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
    }
  };

  return (
    <div className="relative h-[110px] w-[280px] overflow-hidden rounded-xl bg-white text-gray-800 shadow-lg">
      <div className="flex h-full flex-col items-center justify-center px-3 text-center">
        <span className="text-3xl">{emoji}</span>
        <span className="mt-1 text-sm font-semibold">{prize}</span>
      </div>
      <canvas
        ref={canvasRef}
        width={280}
        height={110}
        style={{ touchAction: "none" }}
        className={`absolute inset-0 transition-opacity duration-700 ${
          done ? "opacity-0" : "opacity-100"
        }`}
        onPointerDown={(e) => {
          drawing.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          scratch(e);
        }}
        onPointerMove={scratch}
        onPointerUp={check}
        onPointerCancel={check}
      />
    </div>
  );
}

export default function ScratchCards({ onNext }) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-4 px-4 py-10">
      <h2 className="text-3xl font-bold">Your gift coupons 🎟️</h2>
      <p className="mb-2 text-white/80">Scratch each card with your finger</p>
      {CARDS.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2 }}
        >
          <ScratchCard {...c} />
        </motion.div>
      ))}
      <button
        onClick={onNext}
        className="mt-4 rounded-full bg-white px-8 py-3 font-semibold text-red-700 shadow-lg active:scale-95"
      >
        Read my letter 💌
      </button>
    </div>
  );
}