import React, { useState } from "react";
import { LuX, LuTwitter, LuLink as LinkIcon, LuDownload, LuCheck } from "react-icons/lu";
import { FaWhatsapp, FaSms } from "react-icons/fa";
import { Button } from "./Button";

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  score?: number;
  screenshotUrl?: string | null;
}

export const ShareSheet: React.FC<ShareSheetProps> = ({ isOpen, onClose, score, screenshotUrl }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareText = `I scored ${score || 0} points in AFTER 2014 — Modi Hai Toh Mumkin Hai! Can you beat me? Play here: https://github.com/shivang007-B/AFTER2014 — Developed by Shivang Singhal`;
  const encodedText = encodeURIComponent(shareText);

  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodedText}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedText}`,
    sms: `sms:?body=${encodedText}`,
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText("https://modilander.vercel.app/").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  const handleDownloadScreenshot = () => {
    if (!screenshotUrl) return;
    const a = document.createElement("a");
    a.href = screenshotUrl;
    a.download = "after2014_score.png";
    a.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-md sm:items-center p-4 animate-in fade-in duration-300 font-sans">
      <div className="w-full max-w-sm rounded-[2rem] border border-white/15 bg-[#0a0a14]/95 p-7 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl slide-in-from-bottom-full sm:slide-in-from-bottom-10 transition-all duration-500 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-amber-400/60 blur-[2px] rounded-b-full" />

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black tracking-widest text-white">
              SHARE SCORE
            </h2>
            <span className="text-[11px] tracking-[2px] text-white/65 uppercase font-semibold">AFTER 2014 &middot; Developed by Shivang Singhal</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close share sheet"
            className="text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/15 p-2.5 rounded-full"
          >
            <LuX size={18} />
          </button>
        </div>

        {/* Screenshot preview */}
        {screenshotUrl && (
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="p-2 bg-white/5 border border-white/15 rounded-2xl w-full">
              <img
                src={screenshotUrl}
                alt="Score screenshot"
                className="w-full rounded-xl object-contain max-h-48 drop-shadow-lg"
              />
            </div>
            <button
              onClick={handleDownloadScreenshot}
              className="flex items-center gap-2 text-xs tracking-widest font-bold text-white hover:bg-white/20 transition-all bg-white/10 border border-white/15 px-4 py-2 rounded-full"
            >
              <LuDownload size={15} /> SAVE SCREENSHOT
            </button>
          </div>
        )}

        {score !== undefined && (
          <div className="mb-7 text-center text-sm tracking-wide text-white/85 font-semibold">
            I SCORED <span className="text-amber-400 font-black text-xl mx-1">{score}</span> POINTS!
          </div>
        )}

        <div className="grid grid-cols-4 gap-3">
          <a
            href={shareLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 group"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 group-hover:border-emerald-400/60 group-hover:-translate-y-1 transition-all duration-300">
              <FaWhatsapp size={24} className="text-white/90 group-hover:text-emerald-400 transition-colors" />
            </div>
            <span className="text-[11px] tracking-widest font-bold text-white/70 group-hover:text-white transition-colors">WA</span>
          </a>

          <a
            href={shareLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 group"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 group-hover:border-sky-400/60 group-hover:-translate-y-1 transition-all duration-300">
              <LuTwitter size={24} className="text-white/90 group-hover:text-sky-400 transition-colors" />
            </div>
            <span className="text-[11px] tracking-widest font-bold text-white/70 group-hover:text-white transition-colors">X</span>
          </a>

          <a
            href={shareLinks.sms}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 group-hover:border-amber-400/60 group-hover:-translate-y-1 transition-all duration-300">
              <FaSms size={24} className="text-white/90 group-hover:text-amber-400 transition-colors" />
            </div>
            <span className="text-[11px] tracking-widest font-bold text-white/70 group-hover:text-white transition-colors">SMS</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 group-hover:border-white/50 group-hover:-translate-y-1 transition-all duration-300">
              {copied ? <LuCheck size={22} className="text-emerald-400" /> : <LinkIcon size={22} className="text-white/90 group-hover:text-white transition-colors" />}
            </div>
            <span className="text-[11px] tracking-widest font-bold text-white/70 group-hover:text-white transition-colors">
              {copied ? "COPIED" : "COPY"}
            </span>
          </button>
        </div>

        <div className="mt-6">
          <Button variant="secondary" className="w-full text-xs py-3" onClick={onClose}>
            CLOSE
          </Button>
        </div>
      </div>
    </div>
  );
};
