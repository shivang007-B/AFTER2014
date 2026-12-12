import React, { useState } from "react";
import { IconStar, IconPlay } from "./Icons";

interface ReviewFormProps {
  accentColor?: string;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({ accentColor = "#f97316" }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  const RATING_LABELS = ["", "Needs Coalition", "Opposing", "Promising", "Masterstroke", "Historic Mandate"];

  const handleSend = () => {
    if (rating === 0) {
      setErrorMsg("Please select a star rating before submitting your vote.");
      return;
    }
    setErrorMsg("");
    const reviewer = name.trim() ? ` from ${name.trim()}` : "";
    const text = encodeURIComponent(
      `Hi! Here is my rating${reviewer} for ModiLander: ${rating}/5 Stars (${RATING_LABELS[rating]}). Review: ${message.trim() || "Great satirical arcade game!"}`
    );

    const phones = ["9033640100", "9016590044"];

    phones.forEach((phone, index) => {
      setTimeout(() => {
        window.open(`https://wa.me/91${phone}?text=${text}`, "_blank");
      }, index * 500);
    });
  };

  const activeRating = hoverRating || rating;

  return (
    <div className="flex flex-col gap-5 w-full max-w-[500px] mx-auto p-6 rounded-[24px] glass-panel mt-6 mb-4">
      <div className="flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/15 shadow-inner"
          style={{ background: `${accentColor}18` }}
        >
          <IconStar size={20} color={rating > 0 ? "#fbbf24" : accentColor} />
        </div>
        <div className="flex flex-col">
          <h3 className="text-lg font-black tracking-tight text-white">Submit Your Vote</h3>
          <span className="text-[11px] uppercase tracking-[2.5px] font-semibold text-white/65">
            Your feedback matters
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Star Rating System */}
        <div className="flex flex-col gap-2 px-1">
          <div className="flex items-center justify-between">
            <label className="text-xs uppercase tracking-widest text-white/75 font-bold">Your Rating</label>
            {activeRating > 0 && (
              <span className="text-xs font-bold tracking-wide" style={{ color: "#fbbf24" }}>
                {RATING_LABELS[activeRating]}
              </span>
            )}
          </div>
          <div className="flex gap-2.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                aria-label={`Rate ${s} stars`}
                onMouseEnter={() => setHoverRating(s)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => { setRating(s); setErrorMsg(""); }}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all hover:scale-115 active:scale-95"
              >
                <IconStar
                  size={24}
                  color={activeRating >= s ? "#fbbf24" : "rgba(255,255,255,0.22)"}
                  className={activeRating >= s ? "drop-shadow-[0_0_8px_rgba(251,191,36,0.45)]" : ""}
                />
              </button>
            ))}
          </div>
          {errorMsg && (
            <p className="text-xs font-semibold text-rose-400 mt-1">{errorMsg}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-widest text-white/75 font-bold ml-1">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 transition-all placeholder:text-white/40"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-widest text-white/75 font-bold ml-1">Your Review</label>
          <textarea
            placeholder="Tell us what you think about the game..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 transition-all placeholder:text-white/40 resize-none"
          />
        </div>
      </div>

      <div className="mt-1">
        <button
          type="button"
          onClick={handleSend}
          className="w-full group relative overflow-hidden rounded-xl py-4 px-4 flex items-center justify-center gap-3 transition-all active:scale-[0.98] hover:-translate-y-0.5 bg-white/10 border border-white/20 hover:bg-white/15 hover:border-white/35 shadow-lg"
        >
          <div className="flex -space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-pulse ring-2 ring-black/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse delay-75 ring-2 ring-black/30" />
          </div>
          <span className="text-xs font-black tracking-[3.5px] uppercase text-white">Submit Your Vote</span>
          <IconPlay size={11} color="white" className="opacity-75 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <p className="text-center text-[11px] text-white/55 font-medium tracking-wider">
        Opens WhatsApp to deliver your review directly
      </p>
    </div>
  );
};
