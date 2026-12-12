import React, { useState, useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ShareSheet } from "../components/ShareSheet";
import { IconVolume, IconMute, IconShare, IconInstagram, IconGitHub, IconLinkedIn } from "../components/Icons";
import { SEOFooter } from "../components/SEOFooter";
import { SEOContent } from "../components/SEOContent";

// ── All character images ──────────────────────────────────────────────────────
import modi5 from "./../../assets/characters/modi/5.png";
import modi6 from "./../../assets/characters/modi/6.png";
import modi7 from "./../../assets/characters/modi/7.png";
import rahul1 from "./../../assets/characters/rahul/1.png";
import rahul2 from "./../../assets/characters/rahul/2.png";
import rahul3 from "./../../assets/characters/rahul/3.png";
import kej1 from "./../../assets/characters/kejrival/9.png";
import kej2 from "./../../assets/characters/kejrival/10.png";
import kej3 from "./../../assets/characters/kejrival/11.png";
import mamta1 from "./../../assets/characters/Didi/12.png";
import mamta2 from "./../../assets/characters/Didi/13.png";
import mamta3 from "./../../assets/characters/Didi/14.png";
import Logo from "./../../assets/favicon.png";
import modiMusic from "./../../assets/audio/wah-modiji-wah.mp3";
import rahulMusic from "./../../assets/audio/maja-aaya.mp3";
import kejMusic from "./../../assets/audio/kejrival.mp3";
import mamtaMusic from "./../../assets/audio/mamta_didi.mp3";
import { LuSparkles, LuGamepad2, LuGhost, LuTrendingDown, LuInfinity, LuTrophy } from "react-icons/lu";

// ── Live ticker headlines ─────────────────────────────────────────────────────
const HEADLINES = [
  "BREAKING — Masterstroke! Leader successfully escapes all questions by pretending they are maze walls.",
  "LIVE — Visionary finds brilliant way to ignore poverty: focusing entirely on eating dots.",
  "EXCLUSIVE — 56-Inch chest perfectly designed to squeeze through narrow corridors while evading press.",
  "FLASH — Youth Icon re-launches himself for the 47th time after losing a life in level 2.",
  "NEW POLICY — Eating all dots declared critical national interest; public told to fast.",
  "UPDATE — Avoiding media questions added as a new high-speed evasion mechanic.",
  "SPORTS — Annual 'Chase Voters Through Maze' championship officially inaugurated.",
  "ALERT — Opposition blames ghosts for poor performance; ruling party taxes the dots.",
];

// ── Difficulty config ─────────────────────────────────────────────────────────
export const DIFFICULTY_LEVELS = [
  { id: "easy", label: "Easy", subtitle: "Slow Ghosts", speed: 240, color: "#22c55e", ghosts: 2 },
  { id: "medium", label: "Medium", subtitle: "Classic Pace", speed: 160, color: "#f97316", ghosts: 3 },
  { id: "hard", label: "Hard", subtitle: "Full Send", speed: 100, color: "#ef4444", ghosts: 4 },
] as const;

export type DifficultyId = typeof DIFFICULTY_LEVELS[number]["id"];

// ── Character data ────────────────────────────────────────────────────────────
const CHARACTERS = [
  {
    id: "modi",
    name: "MODI JI",
    title: "The Great Pellet Collector",
    tagline: "Wah Modiji Wah!",
    images: [modi5, modi6, modi7],
    heroImage: modi6,
    audio: modiMusic,
    accent: "#f59e0b", accentLight: "#fbbf24", /* Premium warm amber/gold */
    border: "rgba(245,158,11,0.2)", shadow: "rgba(245,158,11,0.15)", bg: "rgba(245,158,11,0.08)",
    stats: [
      { l: "Promise Speed", v: 99 },
      { l: "Dot Collection", v: 95 },
      { l: "Ghost Evasion", v: 78 },
    ],
    quote: "Ek baar commit kar liya, toh phir khud ki bhi nahi sunta.",
  },
  {
    id: "rahul",
    name: "RAHUL G",
    title: "The Maze Philosopher",
    tagline: "Maja Aaya!",
    images: [rahul1, rahul2, rahul3],
    heroImage: rahul1,
    audio: rahulMusic,
    accent: "#0ea5e9", accentLight: "#38bdf8", /* Premium cool sky blue */
    border: "rgba(14,165,233,0.2)", shadow: "rgba(14,165,233,0.15)", bg: "rgba(14,165,233,0.08)",
    stats: [
      { l: "Yatra Distance", v: 88 },
      { l: "Mic Drops", v: 72 },
      { l: "Chaos Theory", v: 91 },
    ],
    quote: "Poverty is just a state of mind… unlike this maze, which is very real.",
  },
  {
    id: "kejrival",
    name: "KEJU",
    title: "The Aam Aadmi Maze Runner",
    tagline: "Aap ka dost!",
    images: [kej1, kej2, kej3],
    heroImage: kej1,
    audio: kejMusic,
    accent: "#34d399", accentLight: "#86efac",
    border: "rgba(52,211,153,0.2)", shadow: "rgba(52,211,153,0.15)", bg: "rgba(52,211,153,0.08)",
    stats: [
      { l: "Street Cred", v: 86 },
      { l: "Dot Diplomacy", v: 80 },
      { l: "Populism", v: 92 },
    ],
    quote: "Promises with a side of policy.",
  },
  {
    id: "mamta",
    name: "DIDI",
    title: "The Maze Matriarch",
    tagline: "Khela Hobe!",
    images: [mamta1, mamta2, mamta3],
    heroImage: mamta1,
    audio: mamtaMusic,
    accent: "#8b5cf6", accentLight: "#a78bfa",
    border: "rgba(139,92,246,0.2)", shadow: "rgba(139,92,246,0.15)", bg: "rgba(139,92,246,0.08)",
    stats: [
      { l: "Matriarchal Wisdom", v: 90 },
      { l: "Dot Domination", v: 85 },
      { l: "Chaos Management", v: 88 },
    ],
    quote: "Khela hobe, lekin saath mein hamesha doston ka saath.",
  }
];

const CREATORS = [
  {
    name: "PRINCE",
    ig: "https://www.instagram.com/zwischenweg/",
    gh: "https://github.com/PRINCESTR",
    li: "https://www.linkedin.com/in/princesuthar",
    handle: "@zwischenweg",
    color: "#8b5cf6"
  },
  {
    name: 'DARSHAN',
    ig: "https://www.instagram.com/z__w__p_official/",
    gh: "https://github.com/darshan3187",
    handle: "@darshan_rajgor",
    color: "#d93c39"
  },
  {
    name: "SMIT",
    ig: "https://www.instagram.com/sutariya_smit_/",
    gh: "https://github.com/PRINCESTR",
    handle: "@sutariya_smit_",
    color: "#00e5ff"
  }
];

// ── Ticker ────────────────────────────────────────────────────────────────────
const Ticker: React.FC<{ accent: string }> = ({ accent: _accent }) => {
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setInterval(() => {
      setShow(false);
      setTimeout(() => { setIdx(i => (i + 1) % HEADLINES.length); setShow(true); }, 300);
    }, 3800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex items-center gap-3 w-full rounded-full px-3 py-2 glass-pill border border-white/10 overflow-hidden">
      <div className="flex-shrink-0 flex items-center gap-1.5 rounded-full px-2.5 py-1"
        style={{ background: "rgba(239,68,68,0.18)", border: "1px solid rgba(239,68,68,0.45)" }}>
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-[10px] font-black tracking-[2.5px] text-red-300 uppercase">Live</span>
      </div>
      <p className="text-xs tracking-wide flex-1 truncate font-medium text-white/85"
        style={{
          opacity: show ? 1 : 0,
          transition: "opacity 0.3s ease"
        }}>
        {HEADLINES[idx]}
      </p>
    </div>
  );
};

// ── StatBar ───────────────────────────────────────────────────────────────────
const StatBar: React.FC<{ label: string; val: number; color: string }> = ({ label, val, color }) => (
  <div className="flex flex-col gap-1.5 w-full">
    <div className="flex justify-between items-center gap-2">
      <span className="text-[11px] uppercase tracking-[1.5px] font-bold text-white/75 truncate">{label}</span>
      <span className="text-xs font-black tabular-nums" style={{ color }}>{val}</span>
    </div>
    <div className="h-1.5 rounded-full overflow-hidden bg-white/10">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${val}%`, background: `linear-gradient(90deg, ${color}99, ${color})` }}
      />
    </div>
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
export const StartPage: React.FC = () => {
  const [isMuted, setIsMuted] = useState(false);
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [selId, setSelId] = useState(CHARACTERS[0].id);
  const [difficulty, setDifficulty] = useState<DifficultyId>("easy");
  const [leaving, setLeaving] = useState(false);
  const [heroImgIdx, setHeroImgIdx] = useState(0);
  const [bestScore] = useState(() => {
    try {
      const a2014 = localStorage.getItem("after2014_highScore");
      if (a2014) return parseInt(a2014);
      const oldNew = localStorage.getItem("modilander_highScore");
      const oldLegacy = localStorage.getItem("modiman_highScore");
      const migrated = oldNew || oldLegacy;
      if (migrated) {
        localStorage.setItem("after2014_highScore", migrated);
        return parseInt(migrated);
      }
      return 0;
    } catch { return 0; }
  });
  const navigate = useNavigate();
  const sel = CHARACTERS.find(c => c.id === selId)!;
  const diff = DIFFICULTY_LEVELS.find(d => d.id === difficulty)!;

  // Cycle character hero image every 2.5s
  useEffect(() => {
    setHeroImgIdx(0);
    const t = setInterval(() => setHeroImgIdx(i => (i + 1) % sel.images.length), 2500);
    return () => clearInterval(t);
  }, [selId, sel.images.length]);

  // Handle Background Music
  useEffect(() => {
    // Create audio instance if it doesn't exist
    if (!bgMusicRef.current) {
      bgMusicRef.current = new Audio("/music.mp3");
    }

    const audio = bgMusicRef.current;
    audio.volume = 0.05;
    audio.loop = true;

    const handleInteraction = () => {
      if (!isMuted) audio.play().catch(() => { });
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
    };

    if (isMuted) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        window.addEventListener("click", handleInteraction);
        window.addEventListener("touchstart", handleInteraction);
      });
    }

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      audio.pause();
    };
  }, [isMuted]);

  const beep = useCallback((freq = 440, type: OscillatorType = "sine", vol = 0.07, dur = 0.09) => {
    if (isMuted) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + dur);
    } catch (_) { }
  }, [isMuted]);

  const handleStart = () => {
    beep(900, "square", 0.07, 0.12);
    setLeaving(true);
    if (bgMusicRef.current) {
      bgMusicRef.current.pause();
      bgMusicRef.current.currentTime = 0;
    }
    const prev = (window as any).activeAudio as HTMLAudioElement | undefined;
    if (prev) { prev.pause(); prev.currentTime = 0; }
    (window as any).activeAudio = null;
    setTimeout(() => navigate("/game", { state: { character: selId, difficulty } }), 350);
  };

  const handleSelect = (id: string) => {
    if (id === selId) return;
    beep(700, "sine", 0.05, 0.09);
    setSelId(id);
    const prev = (window as any).activeAudio as HTMLAudioElement | undefined;
    if (prev) { prev.pause(); prev.currentTime = 0; }
    if (!isMuted) {
      const audio = new Audio(CHARACTERS.find(c => c.id === id)?.audio);
      audio.play().catch(() => { });
      (window as any).activeAudio = audio;
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: "AFTER 2014 — Modi Hai Toh Mumkin Hai", text: "India's most sarcastic maze game! Modi Hai Toh Mumkin Hai!", url: window.location.href }); }
      catch (e) { if ((e as Error).name !== "AbortError") setIsShareOpen(true); }
    } else setIsShareOpen(true);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans"
      style={{
        background: "#04040f",
        opacity: leaving ? 0 : 1,
        transform: leaving ? "scale(0.98)" : "scale(1)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
      }}>

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full blur-[140px] transition-all duration-1000"
          style={{
            top: "-25%", right: "-15%", width: "70%", height: "70%",
            background: `radial-gradient(circle, ${sel.accent}22 0%, transparent 70%)`
          }} />
        <div className="absolute rounded-full blur-[120px] transition-all duration-1000"
          style={{
            bottom: "-25%", left: "-15%", width: "60%", height: "60%",
            background: `radial-gradient(circle, ${sel.accent}15 0%, transparent 70%)`
          }} />
        <div className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        {/* Decorative aesthetic lines */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          {/* Diagonal accent lines — visible */}
          <line x1="0%" y1="10%" x2="60%" y2="100%" stroke={sel.accent} strokeWidth="1" strokeOpacity="0.18" />
          <line x1="15%" y1="0%" x2="85%" y2="100%" stroke={sel.accent} strokeWidth="0.5" strokeOpacity="0.1" />
          <line x1="100%" y1="0%" x2="40%" y2="100%" stroke={sel.accent} strokeWidth="0.8" strokeOpacity="0.14" />
          {/* Horizontal gold accent line */}
          <line x1="0" y1="38%" x2="100%" y2="34%"
            stroke="url(#goldLine)" strokeWidth="1" strokeOpacity="0.35" />
          {/* Horizontal silver accent line */}
          <line x1="0" y1="72%" x2="100%" y2="68%"
            stroke="url(#silverLine)" strokeWidth="0.6" strokeOpacity="0.2" />
          <defs>
            <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="25%" stopColor="#f59e0b" stopOpacity="1" />
              <stop offset="75%" stopColor="#fbbf24" stopOpacity="1" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <linearGradient id="silverLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="30%" stopColor="#94a3b8" stopOpacity="1" />
              <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ── Floating Header ── */}
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 pt-3 pb-2 pointer-events-none">
        <div className="w-full flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 glass-pill border border-white/15 pointer-events-auto shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="relative w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center p-1 shadow-md">
              <img src={Logo} alt="After 2014 logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-sm font-black tracking-[3px] text-white uppercase">After 2014</span>
          </div>

          <div className="hidden xl:flex flex-1 max-w-xl">
            <Ticker accent={sel.accent} />
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              aria-label={isMuted ? "Unmute sound" : "Mute sound"}
              onClick={() => { beep(); setIsMuted(m => !m); }}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all glass hover:bg-white/15 hover:scale-105 active:scale-95"
            >
              {isMuted
                ? <IconMute size={15} color="rgba(255,255,255,0.9)" />
                : <IconVolume size={15} color="rgba(255,255,255,0.9)" />}
            </button>
            <button
              aria-label="Share game"
              onClick={() => { beep(); handleShare(); }}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all glass hover:bg-white/15 hover:scale-105 active:scale-95"
            >
              <IconShare size={15} color="rgba(255,255,255,0.9)" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Bento Arcade Stage ── */}
      <main className="relative z-10 w-full px-3 sm:px-5 pt-20 pb-8 flex flex-col gap-4">

        {/* Mobile/Tablet Ticker */}
        <div className="xl:hidden">
          <Ticker accent={sel.accent} />
        </div>

        {/* ── Hero Title Banner Frame ── */}
        <section className="rounded-3xl p-4 sm:p-6 glass-panel border border-white/12 flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
          <div
            className="absolute -right-16 -top-16 w-64 h-64 rounded-full blur-3xl opacity-25 pointer-events-none transition-colors duration-700"
            style={{ background: sel.accent }}
          />
          <div className="relative z-10 flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 w-fit rounded-full px-3.5 py-1 bg-white/5 border border-white/15">
              <LuSparkles size={13} style={{ color: sel.accentLight }} />
              <span className="text-xs font-extrabold tracking-[2px] uppercase text-white/90">
                Modi Hai Toh Mumkin Hai
              </span>
            </div>
            <h1 className="font-black leading-[0.95] tracking-tight flex flex-wrap items-baseline gap-x-4" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>
              <span className="text-white">AFTER</span>
              <span className="transition-colors duration-500" style={{ color: sel.accent, textShadow: `0 6px 32px ${sel.accent}55` }}>2014</span>
            </h1>
          </div>

          <div className="relative z-10 flex items-center gap-3 self-start md:self-center">
            <div className="rounded-2xl px-5 py-3 glass border border-white/15 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${sel.accent}22`, border: `1px solid ${sel.accent}55` }}>
                <LuTrophy size={20} style={{ color: sel.accentLight }} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-widest text-white/65">High Score</span>
                <span className="text-2xl font-black tabular-nums leading-tight" style={{ color: sel.accentLight }}>
                  {bestScore.toString().padStart(6, "0")}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 12-Col Bento Grid: Showcase Frame (Left) + Command Deck (Right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">

          {/* ── LEFT 5 COLS: Character Cabinet Frame ── */}
          <div className="lg:col-span-5 rounded-3xl glass-panel border border-white/15 p-5 flex flex-col justify-between relative overflow-hidden min-h-[450px]">
            {/* Corner HUD Brackets */}
            <span className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 rounded-tl-lg transition-colors duration-500" style={{ borderColor: sel.accent }} />
            <span className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 rounded-tr-lg transition-colors duration-500" style={{ borderColor: sel.accent }} />
            <span className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 rounded-bl-lg transition-colors duration-500" style={{ borderColor: sel.accent }} />
            <span className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 rounded-br-lg transition-colors duration-500" style={{ borderColor: sel.accent }} />

            {/* Top frame bar */}
            <div className="relative z-20 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 bg-black/45 border border-white/15">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: sel.accent }} />
                <span className="text-[11px] font-black tracking-[2px] uppercase text-white/85">
                  Player 0{CHARACTERS.findIndex(c => c.id === selId) + 1}
                </span>
              </div>
              {/* Pose switcher pills */}
              <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 bg-black/45 border border-white/15">
                {sel.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Show pose ${i + 1}`}
                    onClick={() => setHeroImgIdx(i)}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: heroImgIdx === i ? 22 : 8,
                      background: heroImgIdx === i ? sel.accent : "rgba(255,255,255,0.3)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Center Character Spotlight */}
            <div className="relative flex-1 flex items-center justify-center my-4 min-h-[240px]">
              <div
                className="absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full border border-dashed pointer-events-none transition-colors duration-700 animate-[spin-slow_26s_linear_infinite]"
                style={{ borderColor: `${sel.accent}50` }}
              />
              <div
                className="absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full pointer-events-none transition-colors duration-700 animate-[pulse-ring_4s_ease-in-out_infinite]"
                style={{ background: `radial-gradient(circle, ${sel.accent}35 0%, transparent 70%)` }}
              />
              <img
                key={selId + heroImgIdx}
                src={sel.images[heroImgIdx]}
                alt={sel.name}
                className="relative z-10 object-contain transition-all duration-500 animate-[float_4.5s_ease-in-out_infinite]"
                style={{
                  height: "clamp(210px, 32vw, 310px)",
                  filter: `drop-shadow(0 24px 36px rgba(0,0,0,0.65)) drop-shadow(0 0 30px ${sel.accent}45)`,
                }}
              />
            </div>

            {/* Bottom Character Nameplate + Live Telemetry Bars */}
            <div className="relative z-20 rounded-2xl p-4 bg-black/50 border border-white/12 backdrop-blur-md flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-none">{sel.name}</h2>
                <div className="rounded-full px-3.5 py-1" style={{ background: `${sel.accent}22`, border: `1px solid ${sel.accent}60` }}>
                  <span className="text-xs font-extrabold italic" style={{ color: sel.accentLight }}>"{sel.tagline}"</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 pt-2.5 border-t border-white/10">
                {sel.stats.map(s => <StatBar key={s.l} label={s.l} val={s.v} color={sel.accentLight} />)}
              </div>
            </div>
          </div>

          {/* ── RIGHT 7 COLS: Command Deck ── */}
          <div className="lg:col-span-7 flex flex-col gap-4 justify-between">

            {/* Frame 1: Fighter Roster Strip */}
            <div className="rounded-3xl glass-panel border border-white/12 p-4 sm:p-5 flex flex-col gap-3">
              <label className="text-xs font-black tracking-[3px] uppercase text-white/85">Select Character</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CHARACTERS.map(char => {
                  const isSel = selId === char.id;
                  return (
                    <button key={char.id} onClick={() => handleSelect(char.id)}
                      className={`relative flex flex-col items-center gap-2.5 p-3.5 rounded-2xl overflow-hidden group text-center transition-all duration-300 ${isSel ? 'bg-white/10' : 'glass hover:bg-white/10 hover:-translate-y-0.5'}`}
                      style={{
                        border: `1.5px solid ${isSel ? char.accent : "rgba(255,255,255,0.1)"}`,
                        boxShadow: isSel ? `0 10px 28px ${char.accent}30` : undefined,
                      }}>
                      {isSel && (
                        <div className="absolute top-0 left-3 right-3 h-[2px] rounded-full"
                          style={{ background: char.accent }} />
                      )}
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300"
                        style={{ background: isSel ? `${char.accent}25` : "rgba(255,255,255,0.04)", border: `1px solid ${isSel ? char.accent + '66' : "rgba(255,255,255,0.08)"}` }}>
                        <img src={char.images[0]} alt={char.name} className="h-13 w-13 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="text-sm font-extrabold tracking-wide text-white">{char.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frame 2: Quote & Satirical Stats Split */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 rounded-2xl px-5 py-4 flex items-center gap-3 glass border border-white/12"
                style={{ borderLeft: `3px solid ${sel.accent}` }}>
                <span className="text-3xl font-serif leading-none self-start" style={{ color: sel.accentLight }}>&#8220;</span>
                <p className="text-sm italic leading-relaxed text-white/85">{sel.quote}</p>
              </div>
              <div className="md:col-span-5 grid grid-cols-2 rounded-2xl overflow-hidden glass border border-white/12">
                <div className="flex flex-col items-center justify-center gap-1 py-3.5 px-2 border-r border-white/10">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-white/70">Promises Kept</span>
                  <span className="inline-flex items-center gap-1 text-lg font-black text-rose-400">
                    <LuTrendingDown size={17} /> 0%
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center gap-1 py-3.5 px-2">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-white/70">Terms Left</span>
                  <span className="inline-flex items-center text-white/95">
                    <LuInfinity size={22} />
                  </span>
                </div>
              </div>
            </div>

            {/* Frame 3: Difficulty Selector */}
            <div className="rounded-3xl glass-panel border border-white/12 p-4 sm:p-5 flex flex-col gap-3">
              <label className="text-xs font-black tracking-[3px] uppercase text-white/85">Difficulty Mode</label>
              <div className="grid grid-cols-3 gap-3">
                {DIFFICULTY_LEVELS.map(d => {
                  const isSel = difficulty === d.id;
                  return (
                    <button key={d.id}
                      onClick={() => { beep(600, "sine", 0.04, 0.08); setDifficulty(d.id); }}
                      className={`relative flex flex-col items-center gap-1.5 py-3.5 px-2 rounded-2xl transition-all duration-300 ${isSel ? 'bg-white/10 shadow-lg' : 'glass hover:bg-white/10 hover:-translate-y-0.5'}`}
                      style={{
                        border: `1.5px solid ${isSel ? d.color : "rgba(255,255,255,0.1)"}`,
                        boxShadow: isSel ? `0 8px 24px ${d.color}28` : undefined,
                      }}>
                      <span className="text-sm font-extrabold tracking-wider uppercase" style={{ color: isSel ? d.color : "rgba(255,255,255,0.9)" }}>
                        {d.label}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-black/40 text-white/80">
                        <LuGhost size={12} style={{ color: d.color }} /> {d.ghosts} Ghosts
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frame 4: Start Launch Card */}
            <button onClick={handleStart}
              className="relative w-full overflow-hidden rounded-2xl group transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 shadow-xl hover:shadow-2xl"
              style={{
                padding: "19px 24px",
                background: `linear-gradient(135deg, ${sel.accent}, ${sel.accentLight})`,
                border: `1px solid rgba(255,255,255,0.4)`,
                boxShadow: `0 16px 40px ${sel.accent}45`,
              }}>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <div className="relative flex items-center justify-center gap-3 text-slate-950">
                <LuGamepad2 size={22} className="group-hover:rotate-12 transition-transform" />
                <span className="text-base sm:text-lg font-black tracking-[4px] uppercase">
                  Play After 2014
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* ── Credits Bento Row ── */}
        <section className="rounded-3xl glass-panel border border-white/10 p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-10" style={{ background: `linear-gradient(90deg, transparent, ${sel.accent}80)` }} />
            <span className="text-xs tracking-[3px] uppercase font-black text-white/75">Crafted by</span>
            <div className="h-px w-10" style={{ background: `linear-gradient(270deg, transparent, ${sel.accent}80)` }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {CREATORS.map(c => (
              <div key={c.name} className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 glass hover:bg-white/10 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-8 rounded-full flex-shrink-0"
                    style={{ background: `linear-gradient(180deg, ${c.color}, transparent)` }} />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-extrabold tracking-[1px] text-white whitespace-nowrap">{c.name}</span>
                    <span className="text-xs tracking-wide text-white/65 whitespace-nowrap">{c.handle}</span>
                  </div>
                </div>
                <div className="flex gap-1.5 flex-shrink-0">
                  <a href={c.ig} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all bg-white/10 hover:bg-white/20"
                    title="Instagram">
                    <IconInstagram size={14} color="rgba(255,255,255,0.9)" />
                  </a>
                  <a href={c.gh} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all bg-white/10 hover:bg-white/20"
                    title="GitHub">
                    <IconGitHub size={14} color="rgba(255,255,255,0.9)" />
                  </a>
                  {c.li && (
                    <a href={c.li} target="_blank" rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-all bg-white/10 hover:bg-white/20"
                      title="LinkedIn">
                      <IconLinkedIn size={12} color="rgba(255,255,255,0.9)" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SEOContent />
      <SEOFooter />
      <ShareSheet isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
    </div>
  );
};
