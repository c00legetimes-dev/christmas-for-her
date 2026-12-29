"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Caveat } from "next/font/google";
import { startMusic, setMuted } from "@/lib/music";
import { NAME } from "@/data/story";

const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

const MY_MESSAGE_1 = "2027 is the year you crack NDA.";
const MY_MESSAGE_2 = "2,026 wishes were for the world. Wish number 2,027 is the only one I really meant.";
const MY_MESSAGE_3 = "Keep studying, keep believing, and keep roasting me.";

const REPLY_LINK =
  "https://wa.me/919315708862?text=" +
  encodeURIComponent("Wish 2,027 received. Happy New Year! Also, you're dead 😂");

const FONT = '"Noto Sans", "Nirmala UI", "Segoe UI", system-ui, sans-serif';

// 60 languages: her languages first, then the rest of the world
const WISHES = [
  ["Hindi", "नया साल मुबारक हो!"],
  ["English", "Happy New Year!"],
  ["Punjabi", "Nawe saal diyan lakh lakh vadhaiyan ji!"],
  ["Haryanvi", "नए साल की घणी घणी बधाई!"],
  ["Marathi", "नवीन वर्षाच्या हार्दिक शुभेच्छा!"],
  ["Gujarati", "નવા વર્ષની શુભકામનાઓ!"],
  ["Bengali", "শুভ নববর্ষ!"],
  ["Tamil", "இனிய புத்தாண்டு வாழ்த்துக்கள்!"],
  ["Telugu", "నూతన సంవత్సర శుభాకాంక్షలు!"],
  ["Kannada", "ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯಗಳು!"],
  ["Malayalam", "പുതുവത്സരാശംസകൾ!"],
  ["Odia", "ନୂଆ ବର୍ଷର ଶୁଭକାମନା!"],
  ["Urdu", "نیا سال مبارک!"],
  ["Bhojpuri", "नया साल के बहुत बहुत बधाई!"],
  ["Rajasthani", "नवा बरस री घणी बधाई!"],
  ["Assamese", "নতুন বছৰৰ শুভেচ্ছা!"],
  ["Nepali", "नयाँ वर्षको शुभकामना!"],
  ["Sanskrit", "नववर्षाभिनन्दनम्!"],
  ["Spanish", "¡Feliz Año Nuevo!"],
  ["French", "Bonne année !"],
  ["German", "Frohes neues Jahr!"],
  ["Italian", "Buon anno!"],
  ["Portuguese", "Feliz Ano Novo!"],
  ["Japanese", "あけましておめでとう！"],
  ["Korean", "새해 복 많이 받으세요!"],
  ["Chinese", "新年快乐！"],
  ["Arabic", "كل عام وأنتم بخير"],
  ["Russian", "С Новым годом!"],
  ["Turkish", "Mutlu yıllar!"],
  ["Dutch", "Gelukkig nieuwjaar!"],
  ["Greek", "Χρόνια πολλά!"],
  ["Swedish", "Gott nytt år!"],
  ["Polish", "Szczęśliwego Nowego Roku!"],
  ["Thai", "สวัสดีปีใหม่"],
  ["Vietnamese", "Chúc mừng năm mới!"],
  ["Indonesian", "Selamat tahun baru!"],
  ["Swahili", "Heri ya mwaka mpya!"],
  ["Hebrew", "שנה טובה!"],
  ["Persian", "سال نو مبارک!"],
  ["Filipino", "Manigong Bagong Taon!"],
  ["Hawaiian", "Hauʻoli Makahiki Hou!"],
  ["Finnish", "Hyvää uutta vuotta!"],
  ["Norwegian", "Godt nytt år!"],
  ["Danish", "Godt nytår!"],
  ["Czech", "Šťastný nový rok!"],
  ["Hungarian", "Boldog új évet!"],
  ["Romanian", "La mulți ani!"],
  ["Ukrainian", "З Новим роком!"],
  ["Irish", "Athbhliain faoi mhaise!"],
  ["Welsh", "Blwyddyn newydd dda!"],
  ["Maori", "Kia pai te tau hou!"],
  ["Zulu", "Unyaka omusha omuhle!"],
  ["Afrikaans", "Gelukkige nuwejaar!"],
  ["Bulgarian", "Честита нова година!"],
  ["Serbian", "Srećna nova godina!"],
  ["Catalan", "Feliç any nou!"],
  ["Icelandic", "Gleðilegt nýtt ár!"],
  ["Sinhala", "සුබ අලුත් අවුරුද්දක් වේවා!"],
  ["Mongolian", "Шинэ жилийн мэнд хүргэе!"],
  ["Esperanto", "Feliĉan Novjaron!"],
];

// timeline (seconds)
const TOTAL = 2026;
const FIRST = 60;
const SLOT = 0.22;
const T_FAST = 7;
const T_TYPE_END = FIRST * SLOT + T_FAST + 0.6;
const WISH_GAP = 3.9; // time between the big readable wishes
const WISH_COUNT = 4; // Hindi, English, Punjabi, Haryanvi
const T_FIN = T_TYPE_END + 18.5;

const PALETTE = ["#ff6b8b", "#ffd166", "#7cf5c0", "#6bc5ff", "#c79bff", "#ff9f5a", "#ffffff"];
const GOLDS = ["#ffd166", "#ffe9a8", "#ffb347", "#ffffff"];

const getCount = (t) => {
  const tf = FIRST * SLOT;
  if (t < tf) return Math.min(FIRST, Math.floor(t / SLOT) + 1);
  const u = Math.min(1, (t - tf) / T_FAST);
  return Math.min(TOTAL, FIRST + Math.floor((TOTAL - FIRST) * Math.pow(u, 2.2)));
};

export default function NewYear() {
  const canvasRef = useRef(null);
  const actxRef = useRef(null);
  const soundRef = useRef(true);
  const [stage, setStage] = useState("start"); // start | run
  const [finale, setFinale] = useState(0); // 0 none, 1 name, 2 message card
  const [prank, setPrank] = useState(0); // 0 sending, 1 failed, 2 delivered
  const [muted, setMutedState] = useState(false);

  const begin = () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        actxRef.current = new AC();
        actxRef.current.resume && actxRef.current.resume();
      }
    } catch (e) {}
      startMusic("music2.mp3");
    setStage("run");
  };

  const toggleMute = () => {
    const m = !muted;
    setMuted(m);
    soundRef.current = !m;
    setMutedState(m);
  };

  const replay = () => {
    setFinale(0);
    setPrank(0);
    setStage("start");
  };

  /* ---------- prank sequence on the message card ---------- */
  useEffect(() => {
    if (finale !== 2) return;
    setPrank(0);
    const a = setTimeout(() => setPrank(1), 2600);
    const b = setTimeout(() => {
      setPrank(2);
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.7 },
        colors: ["#ffd166", "#ffffff", "#7cf5c0", "#ff6b8b"],
      });
    }, 5800);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [finale]);

  /* ---------- the canvas animation ---------- */
  useEffect(() => {
    if (stage !== "run") return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let W = 0, H = 0, dpr = 1, sky = null, skyH = 0, stars = [];
    const ps = [];
    const rockets = [];
    const flashes = [];
    const words = [];
    const timers = [];
    let raf = 0;
    let alive = true;
    let tNow = 0;
    let glow = 0;
    let glowC = "#ffd166";

    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const pop = (vol = 0.16) => {
      const ac = actxRef.current;
      if (!ac || !soundRef.current) return;
      try {
        const len = Math.floor(ac.sampleRate * 0.28);
        const buf = ac.createBuffer(1, len, ac.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
        const src = ac.createBufferSource();
        src.buffer = buf;
        const f = ac.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = 900;
        const g = ac.createGain();
        g.gain.value = vol;
        src.connect(f);
        f.connect(g);
        g.connect(ac.destination);
        src.start();
      } catch (e) {}
    };

    const buildScene = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      skyH = Math.round(H * 0.24);
      sky = document.createElement("canvas");
      sky.width = W * dpr;
      sky.height = skyH * dpr;
      const s = sky.getContext("2d");
      s.scale(dpr, dpr);
      let x = -10;
      while (x < W) {
        const bw = rand(26, 56);
        const bh = rand(skyH * 0.25, skyH * 0.95);
        s.fillStyle = pick(["#0a0a1f", "#0d0d26", "#101030"]);
        s.fillRect(x, skyH - bh, bw, bh);
        for (let wy = skyH - bh + 6; wy < skyH - 4; wy += 9) {
          for (let wx = x + 4; wx < x + bw - 5; wx += 8) {
            if (Math.random() < 0.35) {
              s.fillStyle = Math.random() < 0.8 ? "rgba(255,214,120,0.85)" : "rgba(160,220,255,0.8)";
              s.fillRect(wx, wy, 3, 4);
            }
          }
        }
        x += bw + rand(0, 3);
      }
      stars = Array.from({ length: 80 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * 0.7,
        r: rand(0.5, 1.7),
        p: Math.random() * 6,
      }));
    };

    const setFit = (text, size, maxW, weight) => {
      ctx.font = `${weight} ${size}px ${FONT}`;
      const w = ctx.measureText(text).width;
      if (w > maxW) ctx.font = `${weight} ${Math.floor((size * maxW) / w)}px ${FONT}`;
    };

    // sample the pixels of some text, so words can become particles
    const textPoints = (text, size, cx, cy, maxW, maxCount, weight = 700) => {
      const off = document.createElement("canvas");
      const o = off.getContext("2d", { willReadFrequently: true });
      let fs = size;
      o.font = `${weight} ${fs}px ${FONT}`;
      const w0 = o.measureText(text).width;
      if (w0 > maxW) fs = (fs * maxW) / w0;
      o.font = `${weight} ${fs}px ${FONT}`;
      const w = o.measureText(text).width;
      off.width = Math.ceil(w) + 20;
      off.height = Math.ceil(fs * 1.5);
      o.font = `${weight} ${fs}px ${FONT}`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillStyle = "#fff";
      o.fillText(text, off.width / 2, off.height / 2);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const step = fs > 120 ? 4 : fs > 70 ? 3 : 2;
      let pts = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 128) {
            pts.push({ x: x - off.width / 2 + cx, y: y - off.height / 2 + cy });
          }
        }
      }
      if (pts.length > maxCount) {
        const keep = maxCount / pts.length;
        pts = pts.filter(() => Math.random() < keep);
      }
      return pts;
    };

    const addPhys = (x, y, vx, vy, c, life, s = 2, g = 150, tk = false, dr = 0.992) =>
      ps.push({ m: 0, x, y, vx, vy, c, life, age: 0, s, g, tk, dr, ph: Math.random() * 6 });

    const addFlash = (x, y, c, k = 1) => {
      flashes.push({ x, y, c, age: 0, r: 150 * k });
      glow = Math.max(glow, Math.min(1, 0.6 * k));
      glowC = c;
    };

    const layout = (k) => {
      const base = Math.min(34, W * 0.085);
      const gap = Math.min(46, H * 0.065);
      const d = 6 - k;
      return {
        y: H * 0.5 - d * gap,
        size: k === 6 ? base : Math.max(15, base - d * 2.5),
        alpha: k === 6 ? 1 : Math.max(0.15, 1 - d * 0.15),
      };
    };

    // split a wish into 1 or 2 lines so it stays big and readable
    const wishLayout = (text) => {
      const size = Math.min(W * 0.13, 66);
      const maxW = W * 0.9;
      ctx.font = `800 ${size}px ${FONT}`;
      let lines = [text];
      if (ctx.measureText(text).width > maxW) {
        const parts = text.split(" ");
        if (parts.length > 1) {
          let best = 1;
          let bd = 1e9;
          for (let i = 1; i < parts.length; i++) {
            const a = parts.slice(0, i).join(" ").length;
            const b = parts.slice(i).join(" ").length;
            if (Math.abs(a - b) < bd) {
              bd = Math.abs(a - b);
              best = i;
            }
          }
          lines = [parts.slice(0, best).join(" "), parts.slice(best).join(" ")];
        }
      }
      const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
      const fs = widest > maxW ? (size * maxW) / widest : size;
      return { lines, fs, maxW };
    };

    const drawStars = (t) => {
      for (const st of stars) {
        ctx.globalAlpha = 0.35 + 0.4 * Math.sin(t * 2 + st.p);
        ctx.fillStyle = "#fff";
        ctx.fillRect(st.x, st.y, st.r, st.r);
      }
      ctx.globalAlpha = 1;
    };

    const blob = (x, y, r, col) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, col);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };

    const drawType = (t) => {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#05051a");
      g.addColorStop(1, "#1b0b33");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      blob(W * (0.3 + 0.12 * Math.sin(t * 0.6)), H * 0.35, W * 0.7, "rgba(120,60,200,0.22)");
      blob(W * (0.75 + 0.1 * Math.cos(t * 0.5)), H * 0.6, W * 0.6, "rgba(255,120,90,0.14)");
      drawStars(t);
      ctx.drawImage(sky, 0, H - skyH, W, skyH);

        const count = getCount(t);
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      const frac = t < FIRST * SLOT ? Math.min(1, ((t % SLOT) / SLOT) * 1.8) : 1;
      ctx.textAlign = "left";
      for (let k = 0; k < 7; k++) {
        const idx = count - (6 - k);
        if (idx < 1) continue;
        const L = layout(k);
        const [lang, text] = WISHES[(idx - 1) % 60];
        const newest = k === 6;
        const chars = Array.from(text);
        const shown = newest && frac < 1 ? chars.slice(0, Math.max(1, Math.ceil(chars.length * frac))).join("") : text;
        ctx.globalAlpha = L.alpha;
        setFit(text, L.size, W * 0.88, newest ? 800 : 600);
        const w = ctx.measureText(text).width;
        if (newest) {
          ctx.shadowColor = "#ffd166";
          ctx.shadowBlur = 18;
          ctx.fillStyle = "#ffe9a8";
        } else {
          ctx.fillStyle = "#fff";
        }
        ctx.fillText(shown, (W - w) / 2, L.y);
        ctx.shadowBlur = 0;
        if (newest) {
          ctx.globalAlpha = 0.85;
          ctx.textAlign = "center";
          ctx.font = `700 ${Math.max(11, W * 0.03)}px ${FONT}`;
          ctx.fillStyle = "#ffd166";
          ctx.fillText(lang.toUpperCase(), W / 2, L.y + L.size * 1.05);
          ctx.textAlign = "left";
        }
      }
      ctx.globalAlpha = 1;
      ctx.textAlign = "center";
    };

    // end of typing: the newest line crumbles into gold sparks
    const dissolve = () => {
      pop(0.22);
      addFlash(W / 2, H * 0.5, "#ffe9a8", 2.2);
      const L = layout(6);
      const text = WISHES[(TOTAL - 1) % 60][1];
      const pts = textPoints(text, L.size, W / 2, L.y, W * 0.88, 260, 800);
      for (const p of pts) {
        addPhys(
          p.x,
          p.y,
          (p.x - W / 2) * rand(0.6, 1.6) + rand(-50, 50),
          (p.y - H / 2) * rand(0.3, 1) - rand(60, 200),
          pick(GOLDS),
          rand(1.4, 2.4),
          2.4,
          260,
          true
        );
      }
      ctx.fillStyle = "rgba(5,5,26,0.7)";
      ctx.fillRect(0, 0, W, H);
    };

    // a big readable wish made of sparks, with a sharp glowing copy of the text
    const spawnWish = (idx, cx, cy) => {
      const [lang, text] = WISHES[idx];
      const { lines, fs, maxW } = wishLayout(text);
      const lineH = fs * 1.3;
      const size = W < 500 ? 1.9 : 2.5;
      for (let i = 0; i < lines.length; i++) {
        const cyi = cy + (i - (lines.length - 1) / 2) * lineH;
        const pts = textPoints(lines[i], fs, cx, cyi, maxW, 1500, 800);
        for (const p of pts) {
          ps.push({
            m: 1, sx: cx, sy: cy, tx: p.x, ty: p.y, x: cx, y: cy,
            tw: rand(0.8, 1.05), holdT: 2.1, hold: false, age: -rand(0, 0.12),
            c: pick(GOLDS), s: size, ph: Math.random() * 6, vx: 0, vy: 0, g: 260, life: 1,
            tk: true, dr: 0.985,
          });
        }
      }
      words.push({ lang, lines, fs, lineH, cx, cy, tb: tNow });
    };

    const burst = (r) => {
      if (r.wish !== undefined) {
        pop(0.22);
        addFlash(r.x, r.y, "#ffe9a8", 1.5);
        spawnWish(r.wish, r.x, r.y);
        return;
      }
      pop(0.16);
      const kind = pick(["peony", "peony", "ring", "willow", "sparkle"]);
      const c1 = r.c;
      const c2 = pick(PALETTE);
      addFlash(r.x, r.y, c1, 1);
      if (kind === "peony") {
        const n = Math.floor(rand(80, 120));
        const sp = rand(110, 230);
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const v = sp * (0.35 + Math.random() * 0.65);
          addPhys(r.x, r.y, Math.cos(a) * v, Math.sin(a) * v, Math.random() < 0.7 ? c1 : c2, rand(1.1, 1.8), 2.2, 150);
        }
      } else if (kind === "ring") {
        const n = 64;
        const sp = rand(140, 200);
        const tilt = rand(0.45, 1);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          addPhys(r.x, r.y, Math.cos(a) * sp, Math.sin(a) * sp * tilt, i % 2 ? c1 : c2, rand(1.3, 1.7), 2.4, 110);
        }
        for (let i = 0; i < 24; i++) {
          const a = Math.random() * Math.PI * 2;
          addPhys(r.x, r.y, Math.cos(a) * 60, Math.sin(a) * 60, "#ffffff", rand(0.8, 1.2), 2, 100);
        }
      } else if (kind === "willow") {
        const n = Math.floor(rand(70, 100));
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const v = rand(70, 150);
          addPhys(r.x, r.y, Math.cos(a) * v, Math.sin(a) * v, pick(GOLDS), rand(2.0, 3.0), 2, 85, true, 0.986);
        }
      } else {
        const n = Math.floor(rand(90, 130));
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const v = rand(60, 210);
          addPhys(r.x, r.y, Math.cos(a) * v, Math.sin(a) * v, Math.random() < 0.5 ? "#ffffff" : c1, rand(1.3, 2.2), 2, 120, true, 0.988);
        }
      }
    };

    const launch = (o = {}) => {
      const sy = H - skyH * 0.55;
      rockets.push({
        x: o.x ?? rand(W * 0.12, W * 0.88),
        sy, y: sy,
        ty: o.ty ?? rand(H * 0.14, H * 0.4),
        t: 0, dur: o.dur ?? rand(0.85, 1.2),
        wish: o.wish, c: o.wish !== undefined ? "#ffe9a8" : pick(PALETTE),
      });
    };

    // big "2027" built from particles
    const spawn2027 = () => {
      const pts = textPoints("2027", Math.min(W * 0.36, 200), W / 2, H * 0.34, W * 0.9, 1100, 800);
      for (const p of pts) {
        ps.push({
          m: 1, sx: rand(0, W), sy: H - skyH * 0.5, tx: p.x, ty: p.y, x: 0, y: 0,
          tw: rand(1.2, 1.9), holdT: 0, hold: true, age: -rand(0, 0.4),
          c: pick(GOLDS), s: 2.6, ph: Math.random() * 6, vx: 0, vy: 0, g: 0, life: 1,
          tk: false, dr: 0.992,
        });
      }
      [0, 500, 1000, 1500].forEach((d) => timers.push(setTimeout(() => pop(0.2), d)));
      timers.push(setTimeout(() => setFinale(1), 2600));
      timers.push(setTimeout(() => setFinale(2), 6500));
    };

    buildScene();
    window.addEventListener("resize", buildScene);

    let last = performance.now();
    const t0 = last;
    let phase = "type";
    let nextR = 0;
    let wq = [];

    const loop = (now) => {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = (now - t0) / 1000;
      tNow = t;

      if (phase === "type") {
        drawType(t);
        if (t >= T_TYPE_END) {
          dissolve();
          phase = "fire";
          nextR = t + 0.6;
          wq = Array.from({ length: WISH_COUNT }, (_, i) => ({ at: t + 0.8 + i * WISH_GAP, idx: i }));
        }
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgba(5,5,26,0.22)";
        ctx.fillRect(0, 0, W, H);
        drawStars(t);
        ctx.drawImage(sky, 0, H - skyH, W, skyH);

        // the skyline glows in the color of the last burst
        if (glow > 0.01) {
          ctx.globalCompositeOperation = "lighter";
          const gg = ctx.createLinearGradient(0, H - skyH, 0, H);
          gg.addColorStop(0, "rgba(0,0,0,0)");
          gg.addColorStop(1, glowC);
          ctx.globalAlpha = glow * 0.22;
          ctx.fillStyle = gg;
          ctx.fillRect(0, H - skyH, W, skyH);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          glow -= dt * 1.6;
        }

        if (phase === "fire" && t >= T_FIN) {
          phase = "fin";
          spawn2027();
        }

        // the big readable wishes
        if (phase === "fire" && wq.length && t >= wq[0].at) {
          const w = wq.shift();
          launch({ x: W / 2, ty: H * 0.3, wish: w.idx, dur: 1.0 });
        }

        if (t >= nextR && ps.length < 4600) {
          const wishActive = words.length > 0 || (phase === "fire" && wq.length && wq[0].at - t < 1.2);
          const sideX = () => (Math.random() < 0.5 ? rand(W * 0.06, W * 0.24) : rand(W * 0.76, W * 0.94));
          if (phase === "fire") {
            launch(wishActive ? { x: sideX(), ty: rand(H * 0.14, H * 0.4) } : {});
            nextR = t + (wishActive ? rand(0.6, 0.95) : rand(0.3, 0.55));
          } else {
            launch({ x: sideX(), ty: rand(H * 0.1, H * 0.3) });
            nextR = t + rand(0.7, 1.2);
          }
        }
      }

      // rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.t += dt;
        const u = Math.min(1, r.t / r.dur);
        r.y = r.sy + (r.ty - r.sy) * (1 - Math.pow(1 - u, 2));
        addPhys(r.x + rand(-1, 1), r.y, rand(-12, 12), rand(10, 40), "#ffd9a0", 0.45, 2, 60);
        if (u >= 1) {
          burst(r);
          rockets.splice(i, 1);
        }
      }

      // particles
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.age += dt;
        if (p.m === 1) {
          if (p.age < 0) continue;
          if (p.age < p.tw) {
            const k = 1 - Math.pow(1 - p.age / p.tw, 3);
            p.x = p.sx + (p.tx - p.sx) * k;
            p.y = p.sy + (p.ty - p.sy) * k;
          } else if (p.hold || p.age < p.tw + p.holdT) {
            p.x = p.tx + Math.sin(t * 3 + p.ph) * 0.5;
            p.y = p.ty + Math.cos(t * 2.4 + p.ph) * 0.5;
          } else {
            p.m = 0;
            p.vx = rand(-90, 90);
            p.vy = rand(-120, 40);
            p.g = 260;
            p.age = 0;
            p.life = rand(1, 1.8);
            p.tk = true;
            p.dr = 0.985;
          }
        } else {
          p.vx *= p.dr;
          p.vy *= p.dr;
          p.vy += p.g * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.age > p.life) {
            ps[i] = ps[ps.length - 1];
            ps.pop();
          }
        }
      }

      if (phase !== "type") {
        ctx.globalCompositeOperation = "lighter";

        // flashes
        for (let i = flashes.length - 1; i >= 0; i--) {
          const f = flashes[i];
          f.age += dt;
          const k = 1 - f.age / 0.35;
          if (k <= 0) {
            flashes.splice(i, 1);
            continue;
          }
          const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
          g.addColorStop(0, f.c);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.globalAlpha = k * 0.4;
          ctx.fillStyle = g;
          ctx.fillRect(f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
        }

        // sparks
        for (const p of ps) {
          if (p.m === 1 && p.age < 0) continue;
          let a = p.m === 0 ? Math.pow(Math.max(0, 1 - p.age / p.life), 0.7) : 1;
          if (p.m === 0 && p.tk) a *= 0.55 + 0.45 * Math.sin(t * 28 + p.ph);
          if (p.m === 1 && p.hold) a *= 0.8 + 0.2 * Math.sin(t * 5 + p.ph);
          ctx.globalAlpha = a;
          ctx.fillStyle = p.c;
          ctx.fillRect(p.x, p.y, p.s, p.s);
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#fff";
        for (const r of rockets) ctx.fillRect(r.x - 1.5, r.y - 1.5, 3, 3);
        ctx.globalCompositeOperation = "source-over";

        // sharp glowing text on top of the sparks, so the wish is always readable
        for (let i = words.length - 1; i >= 0; i--) {
          const w = words[i];
          const a0 = t - w.tb;
          if (a0 > 3.8) {
            words.splice(i, 1);
            continue;
          }
          const a = a0 < 0.7 ? 0 : a0 < 1.2 ? (a0 - 0.7) / 0.5 : a0 < 3.1 ? 1 : Math.max(0, 1 - (a0 - 3.1) / 0.6);
          if (a <= 0) continue;
          ctx.globalAlpha = a;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = `800 ${w.fs}px ${FONT}`;
          ctx.shadowColor = "#ffcf5a";
          ctx.shadowBlur = 22;
          ctx.fillStyle = "#fff6d6";
          w.lines.forEach((line, li) => {
            const y = w.cy + (li - (w.lines.length - 1) / 2) * w.lineH;
            ctx.fillText(line, w.cx, y);
          });
          ctx.shadowBlur = 0;
          ctx.font = `700 ${Math.max(11, Math.min(15, W * 0.032))}px ${FONT}`;
          ctx.fillStyle = "#ffd166";
          const ly = w.cy + ((w.lines.length - 1) / 2) * w.lineH + w.fs * 0.95;
          ctx.fillText(w.lang.toUpperCase(), w.cx, ly);
          ctx.globalAlpha = 1;
        }
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", buildScene);
    };
  }, [stage]);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#05051a] text-white">
      {/* ---------- START SCREEN ---------- */}
      {stage === "start" && (
        <div className="flex h-full flex-col items-center justify-center px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className={`${hand.className} text-4xl`}
          >
            {NAME}, I have something to tell you...
          </motion.p>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: [1, 1.06, 1] }}
            transition={{ delay: 1.6, duration: 1.6, repeat: Infinity }}
            onClick={begin}
            className="mt-10 rounded-full bg-gradient-to-r from-yellow-300 to-orange-400 px-10 py-3 text-lg font-bold text-[#2a1200] shadow-lg active:scale-95"
          >
            Tap to start
          </motion.button>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 2.2 }}
            className="mt-6 text-xs"
          >
            Turn your volume up a little
          </motion.p>
        </div>
      )}

      {/* ---------- CANVAS ---------- */}
      {stage === "run" && (
        <>
          <canvas ref={canvasRef} className="absolute inset-0 block" />

          <button
            onClick={toggleMute}
            className="absolute right-3 top-3 z-20 rounded-full bg-black/40 px-3 py-1 text-sm"
          >
            {muted ? "🔇" : "🔊"}
          </button>

          {/* name under the 2027 */}
          <AnimatePresence>
            {finale === 1 && (
              <motion.div
                key="name"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.8 }}
                className="pointer-events-none absolute inset-x-0 top-[52%] z-10 text-center"
              >
                <p className="text-sm font-bold uppercase tracking-[0.35em] text-yellow-300">
                  Happy New Year
                </p>
                <h1 className="mt-2 bg-gradient-to-r from-yellow-200 via-pink-200 to-white bg-clip-text text-6xl font-extrabold text-transparent">
                  {NAME}
                </h1>
              </motion.div>
            )}
          </AnimatePresence>

                    {/* message card with the prank */}
          <AnimatePresence>
            {finale === 2 && (
              <motion.div
                key="card"
                initial={{ opacity: 0, y: 70, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", damping: 15, stiffness: 90 }}
                className="absolute inset-x-4 bottom-4 z-10 mx-auto max-w-sm"
              >
                <style>{`
                  @keyframes nyborder { 0% { background-position: 0% 50%; } 100% { background-position: 300% 50%; } }
                  @keyframes nyshine { 0% { transform: translateX(-130%) skewX(-20deg); } 60%,100% { transform: translateX(260%) skewX(-20deg); } }
                  @keyframes nyfloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
                  @keyframes nytw { 0%,100% { opacity: .25; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.25); } }
                `}</style>

                {/* animated rainbow-gold border with glow */}
                <div
                  className="rounded-[28px] p-[2px]"
                  style={{
                    background: "linear-gradient(120deg,#ffd166,#ff6b8b,#c79bff,#6bc5ff,#7cf5c0,#ffd166)",
                    backgroundSize: "300% 300%",
                    animation: "nyborder 6s linear infinite",
                    boxShadow: "0 0 36px rgba(255,209,102,0.35), 0 0 90px rgba(199,155,255,0.3)",
                  }}
                >
                  <div className="relative max-h-[52vh] overflow-y-auto overflow-x-hidden rounded-[26px] bg-gradient-to-b from-[#2a1558] via-[#160d38] to-[#0b0820] px-5 pb-5 pt-6 text-center">
                    {/* soft glow blobs */}
                    <div className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full bg-pink-500/25 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-yellow-400/20 blur-3xl" />

                    {/* twinkling sparkles */}
                    <span className="pointer-events-none absolute left-3 top-3 text-lg" style={{ animation: "nytw 2s ease-in-out infinite" }}>✨</span>
                    <span className="pointer-events-none absolute right-4 top-6 text-sm" style={{ animation: "nytw 2.4s ease-in-out 0.5s infinite" }}>✨</span>
                    <span className="pointer-events-none absolute bottom-16 left-4 text-sm" style={{ animation: "nytw 2.2s ease-in-out 1s infinite" }}>⭐</span>
                    <span className="pointer-events-none absolute bottom-24 right-3 text-lg" style={{ animation: "nytw 2.6s ease-in-out 0.3s infinite" }}>✨</span>

                    {prank < 2 ? (
                      <div className="relative">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">
                          Sending wish 2,027
                        </p>
                        <div className="mx-auto mt-4 h-3 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: "96%" }}
                            transition={{ duration: 2.4, ease: "easeOut" }}
                            className={`h-full rounded-full ${
                              prank === 1
                                ? "bg-red-500 shadow-[0_0_14px_rgba(239,68,68,0.8)]"
                                : "bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 shadow-[0_0_14px_rgba(255,180,80,0.8)]"
                            }`}
                          />
                        </div>
                        <p className="mt-2 text-xs text-white/60">2,026 / 2,027 sent</p>

                        {prank === 1 && (
                          <motion.div
                            initial={{ x: 0, opacity: 0 }}
                            animate={{ x: [0, -8, 8, -6, 6, 0], opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="mt-4 rounded-2xl border border-red-400/60 bg-red-500/15 px-4 py-3 text-sm font-semibold text-red-200 shadow-[0_0_20px_rgba(239,68,68,0.25)]"
                          >
                            Wish 2,027 failed to send. Retrying...
                          </motion.div>
                        )}
                      </div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative"
                      >
                        {/* floating gift badge */}
                        <div
                          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-yellow-200 via-orange-300 to-pink-400 text-3xl shadow-[0_0_30px_rgba(255,200,100,0.7)]"
                          style={{ animation: "nyfloat 2.6s ease-in-out infinite" }}
                        >
                          🎆
                        </div>

                        <span className="mt-3 inline-block rounded-full border border-emerald-300/50 bg-emerald-400/15 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-300 shadow-[0_0_16px_rgba(52,211,153,0.35)]">
                          Wish 2,027 delivered
                        </span>

                        <p className={`${hand.className} mt-3 text-4xl font-bold leading-tight`}>
                          <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-yellow-200 bg-clip-text text-transparent">
                            {MY_MESSAGE_1}
                          </span>
                        </p>

                        <p className="mt-1 text-sm tracking-[0.5em] text-yellow-200/60">✦ ✦ ✦</p>

                        <div className="mt-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-inner backdrop-blur">
                          <p className="text-sm leading-relaxed text-white/95">{MY_MESSAGE_2}</p>
                          <p className="mt-2 text-sm font-semibold leading-relaxed text-yellow-100">{MY_MESSAGE_3}</p>
                        </div>

                        {/* shiny reply button */}
                        <a
                          href={REPLY_LINK}
                          className="relative mt-5 inline-block overflow-hidden rounded-full bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 px-8 py-3 text-sm font-extrabold text-[#2a1200] shadow-[0_0_28px_rgba(255,170,80,0.65)] active:scale-95"
                        >
                          <span
                            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/50 blur-md"
                            style={{ animation: "nyshine 2.8s ease-in-out infinite" }}
                          />
                          <span className="relative">Send me a reply 💬</span>
                        </a>

                        <div>
                          <button onClick={replay} className="mt-3 text-xs text-white/60 underline">
                            Replay 🔁
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}