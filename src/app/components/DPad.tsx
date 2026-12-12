import React from "react";
import { LuArrowUp, LuArrowDown, LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { clsx } from "clsx";

interface DPadProps {
  className?: string;
  accentColor?: string;
  onDirection?: (dir: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => void;
}

export const DPad: React.FC<DPadProps> = ({ className, accentColor = "#f59e0b", onDirection }) => {
  const btnStyle: React.CSSProperties = {
    borderColor: `${accentColor}45`,
    boxShadow: `0 6px 20px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)`,
  };
  const btnClass =
    "flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-white/10 border text-white/85 backdrop-blur-md transition-all active:scale-90 active:bg-white/20 active:text-white touch-manipulation";

  return (
    <div className={clsx("grid grid-cols-3 grid-rows-3 gap-2", className)}>
      <div className="col-start-2">
        <button
          aria-label="Move Up"
          onPointerDown={(e) => { e.preventDefault(); onDirection?.('UP'); }}
          style={btnStyle}
          className={btnClass}>
          <LuArrowUp size={28} />
        </button>
      </div>

      <div className="col-start-1 row-start-2">
        <button
          aria-label="Move Left"
          onPointerDown={(e) => { e.preventDefault(); onDirection?.('LEFT'); }}
          style={btnStyle}
          className={btnClass}>
          <LuArrowLeft size={28} />
        </button>
      </div>

      <div className="col-start-2 row-start-2 flex items-center justify-center">
        <div
          className="h-6 w-6 rounded-full backdrop-blur-sm border border-white/15"
          style={{ background: `${accentColor}30`, boxShadow: `0 0 12px ${accentColor}40` }}
        />
      </div>

      <div className="col-start-3 row-start-2">
        <button
          aria-label="Move Right"
          onPointerDown={(e) => { e.preventDefault(); onDirection?.('RIGHT'); }}
          style={btnStyle}
          className={btnClass}>
          <LuArrowRight size={28} />
        </button>
      </div>

      <div className="col-start-2 row-start-3">
        <button
          aria-label="Move Down"
          onPointerDown={(e) => { e.preventDefault(); onDirection?.('DOWN'); }}
          style={btnStyle}
          className={btnClass}>
          <LuArrowDown size={28} />
        </button>
      </div>
    </div>
  );
};
