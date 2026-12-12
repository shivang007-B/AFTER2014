import React, { useState, useCallback } from "react";
import { LuSparkles, LuCheck, LuGamepad2, LuShieldAlert } from "react-icons/lu";
import { modiImages, rahulImages, kejriwalImages, mamtaImages } from "../characterAssets";
import modiVoice from "./../../assets/audio/wah-modiji-wah.mp3";

let hasCompletedIntro = false;

export function markIntroCompleted() {
  hasCompletedIntro = true;
}

export function isIntroCompleted() {
  return hasCompletedIntro;
}

interface IntroGateProps {
  onComplete: () => void;
}

type DodgeState = Record<string, { x: number; y: number; rot: number }>;

const DODGE_MESSAGES = [
  "Nice try! Only Modi Paglu can be selected here.",
  "Too slippery! System only accepts Modi Paglu.",
  "You can push it around, but it won't select!",
  "Access denied — Modi Hai Toh Mumkin Hai!",
];

const NON_SELECTABLE = [
  { id: "rahul", label: "Rahul", img: rahulImages[0], accent: "#0ea5e9" },
  { id: "keju", label: "Keju", img: kejriwalImages[0], accent: "#34d399" },
  { id: "didi", label: "Didi", img: mamtaImages[0], accent: "#8b5cf6" },
];

export const IntroGate: React.FC<IntroGateProps> = ({ onComplete }) => {
  const [modiSelected, setModiSelected] = useState(false);
  const [dodgeMsgIdx, setDodgeMsgIdx] = useState<number | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [offsets, setOffsets] = useState<DodgeState>({
    rahul: { x: 0, y: 0, rot: 0 },
    keju: { x: 0, y: 0, rot: 0 },
    didi: { x: 0, y: 0, rot: 0 },
  });

  const playTone = useCallback((freq: number, endFreq: number, dur = 0.12) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + dur);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (_) {}
  }, []);

  const dodgeOption = useCallback(
    (id: string) => {
      playTone(340, 170, 0.1);
      setDodgeMsgIdx((prev) => (prev === null ? 0 : (prev + 1) % DODGE_MESSAGES.length));

      const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
      const maxX = isMobile ? 55 : 135;
      const maxY = isMobile ? 42 : 80;

      setOffsets((prev) => {
        const cur = prev[id] || { x: 0, y: 0, rot: 0 };
        // Push away to the opposite side so it visibly jumps/slides away
        const dirX = cur.x >= 0 ? -1 : 1;
        const dirY = cur.y >= 0 ? -1 : 1;
        const nextX = dirX * (maxX * 0.45 + Math.random() * maxX * 0.55);
        const nextY = dirY * (maxY * 0.4 + Math.random() * maxY * 0.6);
        const nextRot = (Math.random() - 0.5) * 16;
        return {
          ...prev,
          [id]: {
            x: Math.round(nextX),
            y: Math.round(nextY),
            rot: Math.round(nextRot),
          },
        };
      });
    },
    [playTone]
  );

  const handleSelectModi = () => {
    if (!modiSelected) {
      setModiSelected(true);
      setDodgeMsgIdx(null);
      playTone(520, 880, 0.14);
      try {
        const sfx = new Audio(modiVoice);
        sfx.volume = 0.6;
        sfx.play().catch(() => {});
        (window as any).activeAudio = sfx;
      } catch (_) {}
    }
  };

  const handleEnter = () => {
    if (!modiSelected) return;
    playTone(660, 990, 0.12);
    setLeaving(true);
    markIntroCompleted();
    setTimeout(() => onComplete(), 280);
  };

  return (
    <div
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center px-4 py-10 font-sans select-none"
      style={{
        background: "#04040f",
        opacity: leaving ? 0 : 1,
        transform: leaving ? "scale(0.98)" : "scale(1)",
        transition: "opacity 0.28s ease, transform 0.28s ease",
      }}
    >
      {/* Ambient radial background (zero heavy blur) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(245,158,11,0.16) 0%, transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center gap-7">
        {/* Top Brand + Question (no bg cards behind text) */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="inline-flex items-center gap-2">
            <LuSparkles size={14} className="text-amber-400" />
            <span className="text-xs font-black tracking-[3px] uppercase text-amber-400">
              After 2014 &middot; Modi Hai Toh Mumkin Hai
            </span>
          </div>
          <h1
            className="font-black tracking-tight text-white leading-tight"
            style={{ fontSize: "clamp(32px, 5.5vw, 56px)" }}
          >
            What defines you best?
          </h1>
        </div>

        {/* 4 Options Playground */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full py-4">
          {/* Option 1: Modi Paglu (ONLY selectable option) */}
          <button
            type="button"
            onClick={handleSelectModi}
            className="relative flex flex-col items-center justify-center gap-3 p-4 sm:p-5 rounded-3xl transition-all duration-300 active:scale-95 hover:-translate-y-1"
            style={{
              background: modiSelected
                ? "rgba(245,158,11,0.18)"
                : "rgba(18,20,34,0.65)",
              border: modiSelected
                ? "2px solid #fbbf24"
                : "1.5px solid rgba(245,158,11,0.4)",
              boxShadow: modiSelected
                ? "0 14px 36px rgba(245,158,11,0.35)"
                : "0 10px 28px rgba(0,0,0,0.45)",
            }}
          >
            {modiSelected && (
              <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-md">
                <LuCheck size={14} strokeWidth={3} />
              </span>
            )}
            <img
              src={modiImages[0]}
              alt="Modi Paglu"
              className="h-24 w-24 sm:h-28 sm:w-28 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)]"
            />
            <span className="text-base sm:text-lg font-black tracking-wide text-amber-300">
              Modi Paglu
            </span>
          </button>

          {/* Options 2–4: Rahul, Keju, Didi — drag/push away, never selectable */}
          {NON_SELECTABLE.map((opt) => {
            const pos = offsets[opt.id] || { x: 0, y: 0, rot: 0 };
            return (
              <button
                key={opt.id}
                type="button"
                tabIndex={-1}
                onMouseEnter={() => dodgeOption(opt.id)}
                onPointerDown={(e) => {
                  e.preventDefault();
                  dodgeOption(opt.id);
                }}
                onPointerMove={(e) => {
                  if (e.buttons > 0) dodgeOption(opt.id);
                }}
                onTouchStart={(e) => {
                  e.preventDefault();
                  dodgeOption(opt.id);
                }}
                onClick={(e) => {
                  e.preventDefault();
                  dodgeOption(opt.id);
                }}
                className="relative flex flex-col items-center justify-center gap-3 p-4 sm:p-5 rounded-3xl cursor-not-allowed touch-none"
                style={{
                  background: "rgba(18,20,34,0.6)",
                  border: `1.5px solid rgba(255,255,255,0.14)`,
                  boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
                  transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${pos.rot}deg)`,
                  transition: "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
                  zIndex: pos.x !== 0 || pos.y !== 0 ? 30 : 10,
                }}
              >
                <img
                  src={opt.img}
                  alt={opt.label}
                  draggable={false}
                  className="h-24 w-24 sm:h-28 sm:w-28 object-contain pointer-events-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)]"
                />
                <span
                  className="text-base sm:text-lg font-black tracking-wide pointer-events-none"
                  style={{ color: opt.accent }}
                >
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Playful dodge feedback (no bg card) */}
        <div className="min-h-[24px] flex items-center justify-center">
          {modiSelected ? (
            <p className="text-sm font-bold text-amber-300 tracking-wide">
              Modi Paglu confirmed — ready to play!
            </p>
          ) : dodgeMsgIdx !== null ? (
            <p className="text-sm font-bold text-rose-400 tracking-wide animate-[fade-in_0.2s_ease-out]">
              {DODGE_MESSAGES[dodgeMsgIdx]}
            </p>
          ) : (
            <p className="text-xs font-semibold tracking-widest uppercase text-white/60">
              Choose an option to continue
            </p>
          )}
        </div>

        {/* Enter Game CTA (unlocked once Modi Paglu is selected) */}
        {modiSelected && (
          <button
            type="button"
            onClick={handleEnter}
            className="relative overflow-hidden rounded-2xl px-10 py-4 font-black text-sm sm:text-base tracking-[3.5px] uppercase text-slate-950 transition-all duration-300 active:scale-95 hover:-translate-y-0.5 shadow-xl animate-[fade-in-up_0.3s_ease-out] flex items-center gap-3"
            style={{
              background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
              border: "1px solid rgba(255,255,255,0.45)",
              boxShadow: "0 14px 36px rgba(245,158,11,0.4)",
            }}
          >
            <LuGamepad2 size={20} />
            <span>Enter After 2014</span>
          </button>
        )}

        {/* Entertainment Disclaimer (no bg card behind text) */}
        <div className="max-w-xl pt-3 border-t border-white/10 flex flex-col items-center gap-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[2px] uppercase text-white/80">
            <LuShieldAlert size={14} className="text-amber-400" />
            <span>Disclaimer</span>
          </div>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
            This game is purely for entertainment and comedy — not intended to hurt any political figure, sentiment, or involvement.
          </p>
        </div>
      </div>
    </div>
  );
};
