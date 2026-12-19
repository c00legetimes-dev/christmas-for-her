"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const CARDS = [
  {
    emoji: "📚",
    title: "Daily Pep Talk",
    prize: "A daily 'you've got this' message until your NDA results. No excuses, no skipping.",
  },
  {
    emoji: "🎖️",
    title: "Merit List Manifestation",
    prize: "Your name on the NDA merit list. Already manifesting it for you. ✨",
  },
  {
    special: true,
    emoji: "🎉",
    title: "The Celebration Day",
    prize:
      "The day you crack NDA, I'll take a whole day out for you. You pick the place, the food and the plan. I just show up. Treat's on me. 💖",
    note: "Valid from the day your result arrives 🎓",
  },
];

function ScratchCard({ emoji, title, prize, note, special, onReveal }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const [done, setDone] = useState(false);
  const width = 290;
  const height = special ? 170 : 120;

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, width, height);
    if (special) {
      g.addColorStop(0, "#f6d365");
      g.addColorStop(0.5, "#fff1b8");
      g.addColorStop(1, "#f0a830");
    } else {
      g.addColorStop(0, "#d9d9e3");
      g.addColorStop(0.5, "#f4f4fa");
      g.addColorStop(1, "#b9b9c9");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);

    // little sparkles on the scratch layer
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    for (let i = 0; i < 25; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, 1 + Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = special ? "#8a5a00" : "#6b6b80";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(special ? "✨ Scratch for the big surprise ✨" : "Scratch here ✨", width / 2, height / 2 + 6);
  }, [special, height]);

  const scratch = (e) => {
    if (!drawing.current || done) return;
    const c = canvasRef.current;
    const rect = c.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (c.width / rect.width);
    const y = (e.clientY - rect.top) * (c.height / rect.height);
    const ctx = c.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  };

  const check = () => {
    drawing.current = false;
    if (done) return;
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
      onReveal();
      confetti({
        particleCount: special ? 140 : 60,
        spread: special ? 100 : 70,
        origin: { y: 0.7 },
        colors: special
          ? ["#ffd166", "#ff8fab", "#ffffff", "#f6d365"]
          : ["#ff8fab", "#ffffff", "#ffd166"],
      });
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl shadow-xl ${
        special
          ? "border-2 border-dashed border-yellow-400 bg-gradient-to-br from-[#fff8e1] to-[#ffe0ec]"
          : "bg-white"
      } text-gray-800`}
      style={{ width, height }}
    >
      <div className="flex h-full flex-col items-center justify-center px-4 text-center">
        <motion.span
          animate={done ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] } : {}}
          transition={{ duration: 0.8 }}
          className={special ? "text-4xl" : "text-3xl"}
        >
          {emoji}
        </motion.span>
        <span className={`mt-1 font-bold ${special ? "text-base text-pink-600" : "text-sm text-rose-600"}`}>
          {title}
        </span>
        <span className="mt-1 text-xs leading-snug text-gray-700">{prize}</span>
        {note && <span className="mt-2 text-[11px] font-semibold text-yellow-700">{note}</span>}
      </div>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ touchAction: "none" }}
        className={`absolute inset-0 transition-opacity duration-700 ${
          done ? "pointer-events-none opacity-0" : "opacity-100"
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

/* floating hearts in the background of this page */
function FloatingHearts() {
  const [hearts, setHearts] = useState([]);
  useEffect(() => {
    setHearts(
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 16,
        duration: 8 + Math.random() * 8,
        delay: -Math.random() * 12,
        glyph: ["💗", "💖", "✨", "🌸", "💕"][i % 5],
      }))
    );
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes floatup {
          0% { transform: translateY(105vh) scale(.8); opacity: 0; }
          15% { opacity: .8; }
          100% { transform: translateY(-10vh) scale(1.1); opacity: 0; }
        }
      `}</style>
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animation: `floatup ${h.duration}s linear ${h.delay}s infinite`,
          }}
        >
          {h.glyph}
        </span>
      ))}
    </div>
  );
}

export default function ScratchCards({ onNext }) {
  const [revealed, setRevealed] = useState(0);
  const allDone = revealed >= CARDS.length;

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-4 px-4 py-10">
      <FloatingHearts />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative text-center"
      >
        <h2 className="text-3xl font-extrabold">Your gift coupons 🎟️</h2>
        <p className="mt-1 text-white/80">Scratch each card with your finger</p>
        <p className="mt-2 inline-block rounded-full bg-white/15 px-4 py-1 text-sm backdrop-blur">
          {revealed} / {CARDS.length} revealed 🌸
        </p>
      </motion.div>

      {CARDS.map((c, i) => (
        <motion.div
          key={i}
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.25 }}
        >
          <ScratchCard {...c} onReveal={() => setRevealed((r) => r + 1)} />
        </motion.div>
      ))}

      <AnimatePresence mode="wait">
        {allDone ? (
          <motion.button
            key="ready"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onNext}
            className="relative mt-4 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 px-8 py-3 font-semibold text-white shadow-lg active:scale-95"
          >
            Read my letter 💌
          </motion.button>
        ) : (
          <motion.div key="locked" className="relative mt-4 flex flex-col items-center gap-2">
            <p className="text-sm text-white/70">Scratch all cards to unlock the letter 🔒</p>
            <button onClick={onNext} className="text-xs text-white/50 underline">
              Skip
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}