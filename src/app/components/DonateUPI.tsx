import React, { useState } from "react";
import { LuCoffee, LuHeart, LuCopy, LuCheck, LuDownload } from "react-icons/lu";
import qrCode from "../../assets/QR.png";

export const DonateUPI: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyUPI = () => {
    navigator.clipboard?.writeText("9033640100@upi").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <div className="flex flex-col items-center gap-4 p-5 sm:p-6 rounded-2xl glass-panel shadow-xl transition-all duration-300 hover:border-white/20">
      <div className="flex items-center gap-2 text-xs font-bold tracking-[2.5px] uppercase text-white/85">
        <LuCoffee className="text-amber-400" size={16} />
        <span>Enjoyed the game? Fuel the devs</span>
      </div>

      <a
        href="upi://pay?pa=9033640100@upi&pn=Prince&cu=INR&tn=Support%20ModiLander"
        className="w-full flex justify-center items-center gap-2.5 py-3.5 px-4 rounded-xl transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 shadow-lg hover:shadow-emerald-500/20"
        style={{
          background: "linear-gradient(135deg, #10b981, #059669)",
          border: "1px solid rgba(255, 255, 255, 0.25)",
        }}
      >
        <LuHeart size={15} className="text-white fill-white/30" />
        <span className="text-xs font-extrabold tracking-[3px] uppercase text-white">
          Support ModiLander
        </span>
      </a>

      <div className="flex flex-col items-center gap-3 mt-1 w-full">
        <div className="p-2.5 bg-white rounded-2xl shadow-lg ring-1 ring-white/20">
          <img
            src={qrCode}
            alt="UPI QR Code"
            className="w-24 h-24 object-contain rounded-lg"
          />
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyUPI}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold tracking-wider text-white/90 transition-all active:scale-95"
          >
            <span>9033640100@upi</span>
            {copied ? <LuCheck size={13} className="text-emerald-400" /> : <LuCopy size={13} className="text-white/70" />}
          </button>
          <p className="text-[11px] font-medium text-white/60">
            {copied ? "UPI ID copied to clipboard" : "Scan QR or tap ID to copy"}
          </p>
        </div>

        <a
          href={qrCode}
          download="ModiLander_Support_QR.png"
          className="w-full flex justify-center items-center gap-2 py-2.5 rounded-xl transition-all duration-300 bg-white/5 hover:bg-white/15 border border-white/15 active:scale-[0.98]"
        >
          <LuDownload size={14} className="text-white/80" />
          <span className="text-xs font-bold tracking-[2px] uppercase text-white/85">
            Download QR
          </span>
        </a>
      </div>
    </div>
  );
};
