import React from 'react';
import { FaBolt, FaMobileAlt, FaTrophy, FaGhost } from 'react-icons/fa';

const FEATURES = [
  {
    icon: FaBolt,
    color: 'text-amber-400',
    title: '60 FPS Arcade Engine',
    desc: 'Smooth React & HTML5 gameplay engineered for instant, lag-free browser runs.',
  },
  {
    icon: FaMobileAlt,
    color: 'text-sky-400',
    title: 'Play Anywhere',
    desc: 'Responsive across desktop, iOS, and Android with installable PWA support.',
  },
  {
    icon: FaGhost,
    color: 'text-rose-400',
    title: 'Smart Ghost AI',
    desc: 'Opposition ghosts use Breadth-First Search (BFS) pathfinding to hunt you down.',
  },
  {
    icon: FaTrophy,
    color: 'text-emerald-400',
    title: '3 Difficulty Modes',
    desc: 'Switch between Easy, Medium, and Hard for faster speeds and up to 4 ghosts.',
  },
];

const HIGHLIGHTS = [
  'Instant free browser play — no downloads, accounts, or paywalls.',
  'Precision controls via Arrow Keys, WASD, touch swipes, or mobile D-pad.',
  'Collect Power Pellets to turn the tables and score +200 bonus ghost captures.',
];

export const SEOContent: React.FC = () => {
  return (
    <section className="w-full bg-[#04040f] py-12 px-3 sm:px-5 relative z-0 border-t border-white/10 overflow-hidden">
      <div className="w-full relative z-10 space-y-10 text-white/80 font-sans leading-relaxed">

        {/* Top Split Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-black tracking-[3px] uppercase text-amber-400">
              Game Overview
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              After 2014:{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500">
                Modi Hai Toh Mumkin Hai
              </span>
            </h2>
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-amber-500 to-transparent" />
          </div>

          <div className="lg:col-span-7 space-y-3 text-sm sm:text-base text-white/80">
            <p className="text-base sm:text-lg text-white/90 font-medium">
              <strong>After 2014</strong> is a fast-paced political satire maze game combining classic retro chase mechanics with modern visuals.
            </p>
            <p>
              Pick your leader, clear every promise dot across the labyrinth, activate Power Mode to outsmart the opposition, and chase new high scores directly in your browser.
            </p>
          </div>
        </div>

        {/* 4-Column Feature Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-y border-white/10">
          {FEATURES.map(({ icon: Icon, color, title, desc }) => (
            <div key={title} className="space-y-2">
              <Icon className={`${color} text-xl`} />
              <h3 className="text-base font-bold text-white">{title}</h3>
              <p className="text-sm text-white/75 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom 2-Column Structured Details + Disclaimer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-6 space-y-4">
            <h3 className="text-xl font-black text-white tracking-tight">Why Play After 2014</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-6 space-y-5">
            <div className="space-y-2">
              <h3 className="text-xl font-black text-white tracking-tight">Craft &amp; Credits</h3>
              <p className="text-sm text-white/80">
                Developed by{" "}
                <a
                  href="https://github.com/shivang007-B"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:text-amber-400"
                >
                  Shivang Singhal
                </a>{" "}
                as a free-to-play satirical arcade experience built for quick, replayable fun.
              </p>
            </div>

            <div className="pl-4 border-l-2 border-amber-400/70 space-y-1">
              <p className="text-xs text-white/85 uppercase tracking-wider font-bold">Disclaimer</p>
              <p className="text-xs sm:text-sm italic text-white/75">
                After 2014 is a work of fiction and political satire created strictly for entertainment. It does not represent real-world events or endorse any political figure or party.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
