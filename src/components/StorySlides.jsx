"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Caveat } from "next/font/google";
import { slides, NAME } from "@/data/story";
import { getImageUrl } from "@/lib/supabase";

const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

const MY_NAME = "Rohan";

// Icon shown on each text slide, picked by chapter label
const ICONS = {
  "Chapter 1": "🎒",
  "Then one day...": "📱",
  "Chapter 2": "💬",
  "Then school ended": "🚂",
  "Chapter 3": "🕵️",
  "Chapter 4": "🎬",
  "Fun fact": "⚡",
  "Chapter 5": "🤣",
  "To wrap up": "🎁",
};

// Soft colored glow behind each slide type
const GLOW = {
  text: "#ffb86b",
  photo: "#ff8fab",
  screenshot: "#7aa2ff",
  chat: "#5eead4",
  prank: "#fde047",
};

/* ---------------- TEXT SLIDE ---------------- */
function TextSlide({ chapter, title, text }) {
  const icon = ICONS[chapter] || "✨";

  // split the title into words and a trailing emoji, so the gradient only touches the words
  const match = title.match(/^(.*?)\s*(\p{Extended_Pictographic}.*)$/u);
  const words = match ? match[1] : title;
  const emoji = match ? match[2] : "";

  return (
    <div className="mx-6 w-full max-w-sm rounded-3xl border border-white/20 bg-white/10 px-6 py-8 text-center shadow-2xl backdrop-blur-md">
      <motion.div
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", delay: 0.1 }}
        className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-yellow-200 to-pink-300 shadow-lg"
      >
        <span className="text-4xl" style={{ animation: "sbob 2.4s ease-in-out infinite" }}>
          {icon}
        </span>
      </motion.div>

      <motion.span
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="inline-block rounded-full bg-yellow-300 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-red-900"
      >
        {chapter}
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`${hand.className} mt-3 text-5xl font-bold leading-tight`}
      >
        <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-white bg-clip-text text-transparent">
          {words}
        </span>
        {emoji && <span className="ml-2 inline-block">{emoji}</span>}
      </motion.h2>

      <p className="mt-2 text-sm tracking-[0.4em] text-white/50">✦ ❄ ✦</p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-3 text-base leading-relaxed text-white/90"
      >
        {text}
      </motion.p>
    </div>
  );
}

/* ---------------- PHOTO SLIDE ---------------- */
function PhotoSlide({ image, caption }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex flex-col items-center px-6">
      <motion.div
        initial={{ scale: 0.5, rotate: -12, opacity: 0 }}
        animate={{ scale: 1, rotate: -3, opacity: 1 }}
        transition={{ type: "spring", damping: 12 }}
        className="relative"
      >
        {/* tape */}
        <div className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-3 bg-yellow-200/90 shadow" />
        {/* stickers */}
        <span
          className="absolute -right-5 -top-5 z-10 text-3xl"
          style={{ animation: "sspin 6s linear infinite" }}
        >
          ⭐
        </span>
        <span
          className="absolute -bottom-4 -left-5 z-10 text-3xl"
          style={{ animation: "sbob 2.2s ease-in-out infinite" }}
        >
          ✨
        </span>

        <div className="bg-white p-3 pb-12 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          {failed ? (
            <div className="flex h-72 w-60 items-center justify-center bg-gray-200 px-4 text-center text-xs text-gray-500">
              Image not found: {image}
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={getImageUrl(image)}
              alt={caption}
              className="h-72 w-60 object-cover"
              onError={() => setFailed(true)}
            />
          )}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className={`${hand.className} mt-6 max-w-xs text-center text-3xl leading-snug text-white`}
      >
        {caption}
      </motion.p>
    </div>
  );
}

/* ---------------- SCREENSHOT SLIDE ---------------- */
function ScreenshotSlide({ image, caption }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex flex-col items-center px-6">
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 14 }}
        className="relative rounded-[2rem] border-[6px] border-gray-900 bg-black p-1 shadow-[0_0_45px_rgba(255,170,210,0.35)]"
      >
        <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-gray-900" />
        {failed ? (
          <div className="flex h-64 w-48 items-center justify-center px-4 text-center text-xs text-white/60">
            Image not found: {image}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={getImageUrl(image)}
            alt={caption}
            className="max-h-[48vh] w-auto max-w-[68vw] rounded-[1.5rem] object-contain"
            onError={() => setFailed(true)}
          />
        )}
      </motion.div>

      <motion.p
        initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
        animate={{ opacity: 1, scale: 1, rotate: -2 }}
        transition={{ delay: 0.5, type: "spring" }}
        className={`${hand.className} mt-6 max-w-xs rounded-2xl bg-yellow-200 px-5 py-2 text-center text-2xl font-bold leading-snug text-[#5a2a00] shadow-lg`}
      >
        {caption}
      </motion.p>
    </div>
  );
}

/* ---------------- CHAT SLIDE ---------------- */
function Avatar({ letter, from }) {
  return (
    <div
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow ${
        from === "me"
          ? "bg-gradient-to-br from-emerald-400 to-teal-600"
          : "bg-gradient-to-br from-pink-400 to-orange-400"
      }`}
    >
      {letter}
    </div>
  );
}

function ChatSlide({ messages }) {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(null);

  useEffect(() => {
    const timers = [];
    let t = 400;
    messages.forEach((m, i) => {
      timers.push(setTimeout(() => setTyping(m.from), t));
      t += 900;
      timers.push(
        setTimeout(() => {
          setTyping(null);
          setShown(i + 1);
        }, t)
      );
      t += 350;
    });
    return () => timers.forEach(clearTimeout);
  }, [messages]);

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full max-w-sm px-5"
    >
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#1b1230]/90 shadow-2xl backdrop-blur">
        {/* header */}
        <div className="flex items-center gap-3 bg-gradient-to-r from-pink-500/80 to-orange-400/80 px-4 py-3">
          <div className="flex -space-x-2">
            <Avatar letter={NAME[0]} from="her" />
            <Avatar letter={MY_NAME[0]} from="me" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold text-white">
              {NAME} &amp; {MY_NAME}
            </p>
            <p className="text-[11px] text-white/80">
              {typing ? "typing..." : "online"}
            </p>
          </div>
        </div>

        {/* messages */}
        <div className="flex min-h-[280px] flex-col gap-2.5 p-4">
          {messages.slice(0, shown).map((m, i) => {
            const mine = m.from === "me";
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex items-end gap-2 ${mine ? "flex-row-reverse" : ""}`}
              >
                <Avatar letter={mine ? MY_NAME[0] : NAME[0]} from={m.from} />
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow ${
                    mine
                      ? "rounded-br-sm bg-gradient-to-br from-emerald-400 to-green-600 text-white"
                      : "rounded-bl-sm bg-white text-gray-800"
                  }`}
                >
                  {m.text}
                </div>
              </motion.div>
            );
          })}

          {typing && (
            <div
              className={`flex items-end gap-2 ${
                typing === "me" ? "flex-row-reverse" : ""
              }`}
            >
              <Avatar letter={typing === "me" ? MY_NAME[0] : NAME[0]} from={typing} />
              <div className="flex gap-1 rounded-2xl bg-white/90 px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="block h-2 w-2 rounded-full bg-gray-500"
                    style={{ animation: `sdot 1s ease-in-out ${d * 0.15}s infinite` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ---------------- PRANK SLIDE ---------------- */
function PrankSlide({ fake, real, revealed, onReveal, nudge }) {
  const handleReveal = (e) => {
    e.stopPropagation();
    onReveal();
    confetti({
      particleCount: 60,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#fde047", "#5eead4", "#ffffff", "#fb923c"],
    });
  };

  return (
    <div className="w-full max-w-sm px-5">
      {!revealed ? (
        <motion.div
          key="fake"
          initial={{ rotateX: -80, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-3xl bg-white text-gray-800 shadow-2xl"
        >
          <div className="flex items-center gap-2 bg-red-600 px-4 py-2 text-xs font-extrabold tracking-widest text-white">
            <span className="block h-2 w-2 animate-pulse rounded-full bg-white" />
            BREAKING NEWS
          </div>
          <div className="px-6 py-7 text-center">
            <p className="text-xl font-bold leading-snug">{fake}</p>
            <motion.button
              key={nudge}
              onClick={handleReveal}
              animate={nudge ? { x: [0, -8, 8, -6, 6, 0] } : { scale: [1, 1.06, 1] }}
              transition={nudge ? { duration: 0.4 } : { repeat: Infinity, duration: 1.6 }}
              className="mt-6 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 px-7 py-2.5 text-sm font-bold text-white shadow-lg active:scale-95"
            >
              Tap to verify 👀
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="real"
          initial={{ rotateX: 80, opacity: 0, scale: 0.9 }}
          animate={{ rotateX: 0, opacity: 1, scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className="relative overflow-hidden rounded-3xl bg-white text-gray-800 shadow-2xl"
        >
          <div className="flex items-center gap-2 bg-emerald-500 px-4 py-2 text-xs font-extrabold tracking-widest text-white">
            ✅ VERIFIED · PLOT TWIST
          </div>
          <motion.div
            initial={{ scale: 2.2, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 12 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="absolute right-3 top-12 rounded-md border-2 border-emerald-600 px-2 py-0.5 text-[10px] font-extrabold tracking-widest text-emerald-600"
          >
            FACT CHECKED
          </motion.div>
          <div className="px-6 pb-6 pt-9 text-center">
            <p className="text-xl font-bold leading-snug">{real}</p>
            <p className="mt-5 animate-pulse text-xs text-gray-400">Tap anywhere to continue ›</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ---------------- MAIN ---------------- */
export default function StorySlides({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [nudge, setNudge] = useState(0);
  const slide = slides[index];

  const next = () => {
    // prank slides must be verified first so the joke is never skipped
    if (slide.type === "prank" && !revealed) {
      setNudge((n) => n + 1);
      return;
    }
    if (index < slides.length - 1) {
      setIndex(index + 1);
      setRevealed(false);
    } else {
      onFinish();
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
      setRevealed(false);
    }
  };

  const handleTap = (e) => {
    const x = e.clientX / window.innerWidth;
    if (x < 0.33) prev();
    else next();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const progress = ((index + 1) / slides.length) * 100;

  return (
    <div
      onClick={handleTap}
      className="relative z-10 flex min-h-screen cursor-pointer select-none flex-col overflow-hidden"
    >
      <style>{`
        @keyframes sbob { 0%,100% { transform: translateY(0) rotate(-4deg);} 50% { transform: translateY(-6px) rotate(4deg);} }
        @keyframes sspin { to { transform: rotate(360deg); } }
        @keyframes sdot { 0%,100% { transform: translateY(0); opacity:.5;} 50% { transform: translateY(-4px); opacity:1;} }
      `}</style>

      {/* progress */}
      <div className="relative z-20 flex items-center gap-3 px-4 pr-16 pt-9">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/20">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
            className="h-full rounded-full bg-gradient-to-r from-yellow-300 via-pink-300 to-orange-300"
          />
        </div>
        <span className="text-xs font-semibold text-white/70">
          {index + 1}/{slides.length}
        </span>
      </div>

      {index === 0 && (
        <p className="relative z-20 mt-2 animate-pulse text-center text-xs text-white/70">
          Tap right to continue · tap left to go back
        </p>
      )}

      {/* glow behind the slide */}
      <motion.div
        key={`glow-${index}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.28 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: GLOW[slide.type] }}
      />

      {/* slide */}
      <motion.div
        key={index}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
        className="relative flex flex-1 flex-col items-center justify-center pb-40"
      >
        {slide.type === "text" && <TextSlide {...slide} />}
        {slide.type === "photo" && <PhotoSlide {...slide} />}
        {slide.type === "screenshot" && <ScreenshotSlide {...slide} />}
        {slide.type === "chat" && <ChatSlide messages={slide.messages} />}
        {slide.type === "prank" && (
          <PrankSlide
            {...slide}
            revealed={revealed}
            onReveal={() => setRevealed(true)}
            nudge={nudge}
          />
        )}
      </motion.div>
    </div>
  );
}