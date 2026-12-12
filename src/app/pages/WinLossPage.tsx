import React, { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ShareSheet } from "../components/ShareSheet";
import html2canvas from "html2canvas";
import { LuVolume2, LuVolumeX, LuPlay, LuPause, LuSparkles } from "react-icons/lu";
import { IconHome, IconShare, IconInstagram, IconRefresh, IconTrophy, IconSkull, IconDownload, IconX } from "../components/Icons";
import { SEOFooter } from "../components/SEOFooter";

import { CHARACTER_IMAGE_MAP } from "../characterAssets";
import modiVideo from "./../../assets/win/modiwin.mp4";
import rahulVideo from "./../../assets/win/rahulwin.mp4";
import modiLoseVideo from "./../../assets/win/modi_lose.mp4";
import rahulLoseVideo from "./../../assets/win/rahul_lose.mp4";
import winmodiPhoto from "./../../assets/win/winmodi.png";
import winrahulPhoto from "./../../assets/win/winrahul.png";
import kejwin from "./../../assets/win/Kejriwalwin.mp4";
import kejlose from "./../../assets/win/kejriwal_lose.mp4";
import winkejriwal from "./../../assets/win/winkejriwal.jpg";
import didiWinVideo from "./../../assets/win/didi_win.mp4";
import didiLoseVideo from "./../../assets/win/didi_lose.mp4";
import mamtaPhoto from "./../../assets/characters/Didi/didi (1).png";

// Satirical result messages
const WIN_MESSAGES = [
  "A true visionary! You collected all the dots and left nothing for the public. Masterstroke!",
  "Incredible leadership! Another maze conquered, another set of promises successfully forgotten.",
  "Historic victory! You successfully avoided all accountability and ate everything in sight.",
  "Youth icon triumphs again! Proving that the 47th relaunch is always the charm.",
];
const LOSS_MESSAGES = [
  "Unbelievable! You actually got caught. Must have been an international conspiracy.",
  "Defeat? No, this is just a strategic retreat to launch a new, more expensive Yatra.",
  "The opposition must have hacked the EVMs... I mean, the arcade machines.",
  "Caught by accountability! Don't worry, the media will blame the ghosts anyway.",
];

export const WinLossPage: React.FC = () => {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const shareCardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [autoplayBlockedAudio, setAutoplayBlockedAudio] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const { status, character, difficulty, score } = location.state || {
    status: "loss",
    character: "modi",
    difficulty: "medium",
    score: 0,
  };
  const isWin = status === "win";

  const NAME_MAP: Record<string, string> = { modi: "MODI JI", rahul: "RAHUL G", kejrival: "KEJRIVAL", mamta: "DIDI" };
  const ENEMY_NAME_MAP: Record<string, string> = { modi: "RAHUL G", rahul: "MODI JI", kejrival: "MODI JI", mamta: "MODI JI" };

  const VIDEO_MAP: Record<string, { win: string; lose: string; photo: string; name: string }> = {
    modi: { win: modiVideo, lose: modiLoseVideo, photo: winmodiPhoto, name: NAME_MAP.modi },
    rahul: { win: rahulVideo, lose: rahulLoseVideo, photo: winrahulPhoto, name: NAME_MAP.rahul },
    kejrival: { win: kejwin, lose: kejlose, photo: winkejriwal, name: NAME_MAP.kejrival },
    mamta: { win: didiWinVideo, lose: didiLoseVideo, photo: mamtaPhoto, name: NAME_MAP.mamta },
  };

  const entry = VIDEO_MAP[character] ?? VIDEO_MAP['modi'];
  const videoSrc = isWin ? entry.win : entry.lose;
  const winnerCharId = isWin ? (character in VIDEO_MAP ? character : "modi") : (character === "modi" ? "rahul" : "modi");
  const resultPhotos = useMemo(() => {
    const charImgs = CHARACTER_IMAGE_MAP[winnerCharId] ?? [];
    if (isWin) {
      return [entry.photo, ...charImgs.filter(src => src !== entry.photo)];
    }
    return charImgs.length > 0 ? charImgs : [entry.photo];
  }, [isWin, entry.photo, winnerCharId]);
  const [photoIdx, setPhotoIdx] = useState(0);
  useEffect(() => {
    setPhotoIdx(0);
    if (resultPhotos.length <= 1) return;
    const t = setInterval(() => setPhotoIdx(i => (i + 1) % resultPhotos.length), 2400);
    return () => clearInterval(t);
  }, [resultPhotos]);
  const photoSrc = resultPhotos[photoIdx] ?? entry.photo;
  const winnerName = isWin ? (NAME_MAP[character] ?? NAME_MAP.modi) : (ENEMY_NAME_MAP[character] ?? NAME_MAP.modi);
  const loserName = isWin ? (ENEMY_NAME_MAP[character] ?? NAME_MAP.modi) : (NAME_MAP[character] ?? NAME_MAP.modi);

  // Pick a stable satirical message per result
  const sarcasticMsg = useMemo(() => {
    const pool = isWin ? WIN_MESSAGES : LOSS_MESSAGES;
    return pool[Math.floor(Math.random() * pool.length)];
  }, [isWin, character, score]);

  const accentColor = isWin ? "#0ea5e9" : "#f43f5e";

  // Ensure video plays reliably; auto-unmute on first gesture if autoplay blocked audio
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    setVideoError(false);
    vid.muted = false;

    const unmuteOnGesture = (e: Event) => {
      if (e.target instanceof Element && e.target.closest("[data-video-audio-btn]")) return;
      if (!vid) return;
      vid.muted = false;
      setIsVideoMuted(false);
      setAutoplayBlockedAudio(false);
      if (vid.paused) vid.play().catch(() => {});
      window.removeEventListener("pointerdown", unmuteOnGesture);
      window.removeEventListener("keydown", unmuteOnGesture);
    };

    vid.play()
      .then(() => {
        setIsVideoMuted(false);
        setIsVideoPlaying(true);
        setAutoplayBlockedAudio(false);
      })
      .catch(() => {
        // Fallback to muted autoplay, then unmute automatically on first tap/key
        vid.muted = true;
        setIsVideoMuted(true);
        setAutoplayBlockedAudio(true);
        vid.play()
          .then(() => setIsVideoPlaying(true))
          .catch(() => setIsVideoPlaying(false));
                window.addEventListener("pointerdown", unmuteOnGesture, { passive: true });
        window.addEventListener("keydown", unmuteOnGesture);
      });

    return () => {
      window.removeEventListener("pointerdown", unmuteOnGesture);
      window.removeEventListener("keydown", unmuteOnGesture);
    };
  }, [videoSrc]);

  const toggleVideoMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !isVideoMuted;
    vid.muted = nextMuted;
    setIsVideoMuted(nextMuted);
    setAutoplayBlockedAudio(false);
    if (vid.paused) {
      vid.play().then(() => setIsVideoPlaying(true)).catch(() => {});
    }
  };

  const toggleVideoPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsVideoPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsVideoPlaying(false);
    }
  };

  const beep = useCallback((freq = 440, type: OscillatorType = "sine", vol = 0.08, dur = 0.1) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + dur);
    } catch (_) {}
  }, []);

  const handleScreenshotAndShare = async () => {
    if (!shareCardRef.current) return;
    setIsSharing(true);
    try {
      await new Promise(r => setTimeout(r, 200));
      const canvas = await html2canvas(shareCardRef.current, {
        backgroundColor: "#000000", scale: 2, useCORS: true,
        allowTaint: true, logging: false,
        ignoreElements: el => el.tagName === "VIDEO",
      });
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/png"));
      if (!blob) { setIsSharing(false); setIsShareOpen(true); return; }
      if (screenshotUrl) URL.revokeObjectURL(screenshotUrl);
      const url = URL.createObjectURL(blob);
      setScreenshotUrl(url);
      const file = new File([blob], "after2014_score.png", { type: "image/png" });
      const shareText = `I scored ${score} in AFTER 2014 — Modi Hai Toh Mumkin Hai! Can you beat me?\nPlay: https://github.com/shivang007-B/AFTER2014 — Developed by Shivang Singhal`;
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: "AFTER 2014 Score", text: shareText }); setIsSharing(false); return; }
        catch (err) { if ((err as Error).name === "AbortError") { setIsSharing(false); return; } }
      }
      setIsSharing(false); setIsShareOpen(true);
    } catch (err) {
      console.error("Screenshot failed:", err);
      setIsSharing(false); setIsShareOpen(true);
    }
  };

  const [storyBlob, setStoryBlob] = useState<Blob | null>(null);
  const [storyUrl, setStoryUrl] = useState<string | null>(null);
  const [showStoryModal, setShowStoryModal] = useState(false);
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);

  const generateStoryCanvas = async (): Promise<Blob | null> => {
    // Full Instagram Story resolution: 1080x1920 rendered at 0.5x = 540x960
    const W = 540, H = 960;
    const canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d")!;

    const PRIMARY = isWin ? "#00e5ff" : "#ff3366";
    const ACCENT = isWin ? "#e500ff" : "#ff8c00";
    const BG_MID = isWin ? "#020e14" : "#14020a";

    // ── Background: deep gradient ──────────────────────────────────────
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#030310");
    bgGrad.addColorStop(0.45, BG_MID);
    bgGrad.addColorStop(1, "#030310");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // ── Dot grid ──────────────────────────────────────────────────────
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    for (let x = 0; x < W; x += 26) for (let y = 0; y < H; y += 26) {
      ctx.beginPath(); ctx.arc(x, y, 1, 0, Math.PI * 2); ctx.fill();
    }

    // ── Ambient glow blobs ────────────────────────────────────────────
    const blob1 = ctx.createRadialGradient(W / 2, H * 0.35, 0, W / 2, H * 0.35, 280);
    blob1.addColorStop(0, PRIMARY + "28"); blob1.addColorStop(1, "transparent");
    ctx.fillStyle = blob1; ctx.fillRect(0, 0, W, H);
    const blob2 = ctx.createRadialGradient(W * 0.8, H * 0.7, 0, W * 0.8, H * 0.7, 200);
    blob2.addColorStop(0, ACCENT + "18"); blob2.addColorStop(1, "transparent");
    ctx.fillStyle = blob2; ctx.fillRect(0, 0, W, H);

    // ── Geometric diagonal lines ──────────────────────────────────────
    const drawLine = (x1: number, y1: number, x2: number, y2: number, color: string, w: number) => {
      ctx.save(); ctx.globalAlpha = 0.12; ctx.strokeStyle = color; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    };
    drawLine(-30, 80, 340, H + 50, PRIMARY, 1.5);
    drawLine(60, 0, 440, H * 0.9, PRIMARY, 0.8);
    drawLine(W + 30, 60, 200, H + 30, ACCENT, 1.2);
    drawLine(W - 60, 0, 100, H * 0.85, ACCENT, 0.6);

    // ── Corner bracket — top left ─────────────────────────────────────
    ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = PRIMARY; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(28, 70); ctx.lineTo(28, 28); ctx.lineTo(70, 28); ctx.stroke();
    // top right
    ctx.beginPath(); ctx.moveTo(W - 28, 70); ctx.lineTo(W - 28, 28); ctx.lineTo(W - 70, 28); ctx.stroke();
    // bottom left
    ctx.strokeStyle = ACCENT;
    ctx.beginPath(); ctx.moveTo(28, H - 70); ctx.lineTo(28, H - 28); ctx.lineTo(70, H - 28); ctx.stroke();
    ctx.restore();

    // ── AFTER 2014 top brand ─────────────────────────────────────────
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "900 16px Arial, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.letterSpacing = "5px";
    ctx.fillText("AFTER 2014", W / 2, 48);
    ctx.restore();

    // ── Thin top divider line ─────────────────────────────────────────
    const topLine = ctx.createLinearGradient(60, 0, W - 60, 0);
    topLine.addColorStop(0, "transparent"); topLine.addColorStop(0.5, PRIMARY + "50"); topLine.addColorStop(1, "transparent");
    ctx.strokeStyle = topLine; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(60, 64); ctx.lineTo(W - 60, 64); ctx.stroke();

    // ── Character image panel ──────────────────────────────────────────
    try {
      const img = new Image(); img.crossOrigin = "anonymous";
      await new Promise<void>((res) => { img.onload = () => res(); img.onerror = () => res(); img.src = photoSrc; });
      const imgSize = 240, imgX = (W - imgSize) / 2, imgY = 100;
      // Glow behind image
      const imgGlow = ctx.createRadialGradient(W / 2, imgY + imgSize / 2, 0, W / 2, imgY + imgSize / 2, imgSize * 0.7);
      imgGlow.addColorStop(0, PRIMARY + "30"); imgGlow.addColorStop(1, "transparent");
      ctx.fillStyle = imgGlow; ctx.fillRect(0, 80, W, imgSize + 60);
      // Rounded rect clip
      ctx.save();
      const r = 36;
      ctx.beginPath();
      ctx.moveTo(imgX + r, imgY); ctx.lineTo(imgX + imgSize - r, imgY);
      ctx.arcTo(imgX + imgSize, imgY, imgX + imgSize, imgY + r, r);
      ctx.lineTo(imgX + imgSize, imgY + imgSize - r);
      ctx.arcTo(imgX + imgSize, imgY + imgSize, imgX + imgSize - r, imgY + imgSize, r);
      ctx.lineTo(imgX + r, imgY + imgSize);
      ctx.arcTo(imgX, imgY + imgSize, imgX, imgY + imgSize - r, r);
      ctx.lineTo(imgX, imgY + r);
      ctx.arcTo(imgX, imgY, imgX + r, imgY, r);
      ctx.closePath();
      // Border
      ctx.strokeStyle = PRIMARY + "55"; ctx.lineWidth = 2; ctx.stroke();
      // Background fill
      ctx.fillStyle = PRIMARY + "10"; ctx.fill();
      ctx.clip();
      ctx.drawImage(img, imgX, imgY, imgSize, imgSize);
      ctx.restore();
      // Crisp vector result badge overlay (no emoji)
      ctx.save();
      const bx = imgX + imgSize - 32, by = imgY + imgSize - 10;
      ctx.fillStyle = "#080814";
      ctx.strokeStyle = PRIMARY;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx - 30, by - 16, 60, 28, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PRIMARY;
      ctx.font = "900 12px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(isWin ? "WIN" : "KO", bx, by + 3);
      ctx.restore();
    } catch (_) {}

    // ── RESULT text ────────────────────────────────────────────────────
    const resultY = 392;
    ctx.save();
    ctx.textAlign = "center";
    // Shadow glow pass
    ctx.shadowColor = PRIMARY; ctx.shadowBlur = 30;
    ctx.font = "900 72px Arial Black, Arial, sans-serif";
    ctx.fillStyle = PRIMARY;
    ctx.fillText(isWin ? "YOU WIN!" : "GAME OVER", W / 2, resultY);
    ctx.shadowBlur = 0;
    ctx.restore();

    // ── Winner chip ────────────────────────────────────────────────────
    const chipText = `${winnerName} WINS`;
    const chipY = 428;
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "bold 18px Arial, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.fillText(chipText, W / 2, chipY);
    ctx.restore();

    // ── Horizontal divider ─────────────────────────────────────────────
    const midLine = ctx.createLinearGradient(60, 0, W - 60, 0);
    midLine.addColorStop(0, "transparent"); midLine.addColorStop(0.5, "rgba(255,255,255,0.12)"); midLine.addColorStop(1, "transparent");
    ctx.strokeStyle = midLine; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(60, 456); ctx.lineTo(W - 60, 456); ctx.stroke();

    // ── Score glass card ───────────────────────────────────────────────
    const cardX = 60, cardY = 478, cardW = W - 120, cardH = 130, cardR = 24;
    ctx.save();
    // Card bg
    ctx.beginPath();
    ctx.moveTo(cardX + cardR, cardY); ctx.lineTo(cardX + cardW - cardR, cardY);
    ctx.arcTo(cardX + cardW, cardY, cardX + cardW, cardY + cardR, cardR);
    ctx.lineTo(cardX + cardW, cardY + cardH - cardR);
    ctx.arcTo(cardX + cardW, cardY + cardH, cardX + cardW - cardR, cardY + cardH, cardR);
    ctx.lineTo(cardX + cardR, cardY + cardH);
    ctx.arcTo(cardX, cardY + cardH, cardX, cardY + cardH - cardR, cardR);
    ctx.lineTo(cardX, cardY + cardR);
    ctx.arcTo(cardX, cardY, cardX + cardR, cardY, cardR);
    ctx.closePath();
    const cardGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
    cardGrad.addColorStop(0, "rgba(255,255,255,0.06)");
    cardGrad.addColorStop(1, "rgba(255,255,255,0.02)");
    ctx.fillStyle = cardGrad; ctx.fill();
    ctx.strokeStyle = PRIMARY + "35"; ctx.lineWidth = 1; ctx.stroke();
    // Shine line on top of card
    const cardShine = ctx.createLinearGradient(cardX + 40, 0, cardX + cardW - 40, 0);
    cardShine.addColorStop(0, "transparent"); cardShine.addColorStop(0.5, PRIMARY + "60"); cardShine.addColorStop(1, "transparent");
    ctx.strokeStyle = cardShine; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cardX + 40, cardY); ctx.lineTo(cardX + cardW - 40, cardY); ctx.stroke();
    ctx.restore();

    // Score label
    ctx.save(); ctx.textAlign = "center";
    ctx.font = "bold 12px Arial, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.letterSpacing = "5px";
    ctx.fillText("PROMISES COLLECTED", W / 2, cardY + 34);
    // Score value
    ctx.font = "900 68px Arial Black, Arial, sans-serif";
    ctx.fillStyle = "white";
    ctx.shadowColor = "rgba(255,255,255,0.25)"; ctx.shadowBlur = 20;
    ctx.letterSpacing = "3px";
    ctx.fillText(score.toString().padStart(6, "0"), W / 2, cardY + 105);
    ctx.shadowBlur = 0;
    ctx.restore();

    // ── Developer section ───────────────────────────────────────────────
    const mentY = 650;
    ctx.save(); ctx.textAlign = "center";
    ctx.font = "bold 11px Arial, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.letterSpacing = "3px";
    ctx.fillText("DEVELOPED BY", W / 2, mentY);
    ctx.restore();

    const drawMentionPill = (text: string, cx: number, cy: number, color: string) => {
      ctx.save();
      const metrics = ctx.measureText(text);
      const pw = metrics.width + 36, ph = 38, px = cx - pw / 2, py = cy - ph / 2;
      const pr = 19;
      ctx.beginPath();
      ctx.moveTo(px + pr, py); ctx.lineTo(px + pw - pr, py);
      ctx.arcTo(px + pw, py, px + pw, py + pr, pr);
      ctx.lineTo(px + pw, py + ph - pr);
      ctx.arcTo(px + pw, py + ph, px + pw - pr, py + ph, pr);
      ctx.lineTo(px + pr, py + ph);
      ctx.arcTo(px, py + ph, px, py + ph - pr, pr);
      ctx.lineTo(px, py + pr);
      ctx.arcTo(px, py, px + pr, py, pr);
      ctx.closePath();
      ctx.fillStyle = color + "22"; ctx.fill();
      ctx.strokeStyle = color + "55"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 16px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(text, cx, cy + 6);
      ctx.restore();
    };

    ctx.font = "bold 16px Arial, sans-serif";
    drawMentionPill("SHIVANG SINGHAL", W / 2, mentY + 36, PRIMARY);

    // ── Sarcastic message ───────────────────────────────────────────────
    ctx.save(); ctx.textAlign = "center";
    ctx.font = "italic 14px Arial, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillText(
      isWin ? "Promises collected. Accountability avoided." : "Caught by the opposition. Rare event.",
      W / 2, mentY + 90
    );
    ctx.restore();

    // ── Bottom CTA strip ─────────────────────────────────────────────────
    const stripY = H - 120;
    const stripGrad = ctx.createLinearGradient(0, stripY, 0, H);
    stripGrad.addColorStop(0, "transparent");
    stripGrad.addColorStop(0.4, PRIMARY + "18");
    stripGrad.addColorStop(1, PRIMARY + "08");
    ctx.fillStyle = stripGrad; ctx.fillRect(0, stripY, W, H - stripY);

    // Horizontal line
    const botLine = ctx.createLinearGradient(60, 0, W - 60, 0);
    botLine.addColorStop(0, "transparent"); botLine.addColorStop(0.5, PRIMARY + "40"); botLine.addColorStop(1, "transparent");
    ctx.strokeStyle = botLine; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(60, stripY + 8); ctx.lineTo(W - 60, stripY + 8); ctx.stroke();

    ctx.save(); ctx.textAlign = "center";
    ctx.font = "700 13px Arial, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.letterSpacing = "2px";
    ctx.fillText("Can you beat this?", W / 2, stripY + 44);
    ctx.font = "bold 15px Arial, sans-serif";
    ctx.fillStyle = PRIMARY + "bb";
    ctx.letterSpacing = "1px";
    ctx.fillText("github.com/shivang007-B", W / 2, stripY + 72);
    ctx.font = "700 11px Arial, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.letterSpacing = "3px";
    ctx.fillText("AFTER 2014 · MODI HAI TOH MUMKIN HAI", W / 2, stripY + 100);
    ctx.restore();

    return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png", 0.95));
  };

  const handleInstaStory = async () => {
    beep(700, "sine", 0.06, 0.1);
    setIsGeneratingStory(true);
    try {
      const blob = await generateStoryCanvas();
      if (!blob) { setIsGeneratingStory(false); return; }
      // Revoke old URL
      if (storyUrl) URL.revokeObjectURL(storyUrl);
      const url = URL.createObjectURL(blob);
      setStoryBlob(blob); setStoryUrl(url);
      setIsGeneratingStory(false);
      setShowStoryModal(true);
    } catch (_) { setIsGeneratingStory(false); }
  };

  const doShare = async () => {
    if (!storyBlob) return;
    const file = new File([storyBlob], "after2014_story.png", { type: "image/png" });
    const shareText = `I scored ${score} in AFTER 2014 — Modi Hai Toh Mumkin Hai! Play: github.com/shivang007-B/AFTER2014 — Developed by Shivang Singhal`;

    // 1. Try to copy image to clipboard so user can paste into Instagram
    let copiedToClipboard = false;
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": storyBlob })]);
      copiedToClipboard = true;
    } catch (_) {}

    // 2. Try native Web Share API (opens share sheet → Instagram Stories on mobile)
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: "AFTER 2014 Score", text: shareText });
        setShowStoryModal(false);
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }

    // 3. On iOS/Android: try instagram:// deep link + notify user image is copied
    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
    const isAndroid = /Android/.test(navigator.userAgent);
    if (isIOS || isAndroid) {
      // Open Instagram Stories camera — user can paste the copied image
      window.location.href = "instagram://story-camera";
      // Small delay timeout to show user instructions if Instagram doesn't open
      return;
    }

    // 4. Desktop fallback: download
    if (storyUrl) {
      const a = document.createElement("a");
      a.href = storyUrl; a.download = "after2014_story.png"; a.click();
    }
    void copiedToClipboard;
  };

  return (
    <div className="font-sans select-none" style={{ minHeight: "100dvh", background: "#04040f", position: "relative", overflow: "hidden" }}>

      {/* Ambient glow (pure gradient, zero blur filter lag) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden bg-background">
        <div className="absolute opacity-45"
          style={{ top: "-15%", left: "50%", transform: "translateX(-50%)", width: "90%", height: "75%",
            background: `radial-gradient(circle, ${accentColor}38 0%, transparent 68%)` }} />
        <div className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      </div>

      {/* ── Unified responsive framed layout ── */}
      <div className="relative z-10 w-full px-3 sm:px-5 py-4 sm:py-6 min-h-[100dvh] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">

          {/* ── LEFT / TOP: Full-Frame Clean Video (GPU-accelerated, zero text/overlays) ── */}
          <div className="lg:col-span-6 relative aspect-square lg:aspect-auto lg:min-h-[620px] rounded-3xl overflow-hidden bg-black border border-white/15 shadow-2xl">
            {!videoError ? (
              <video
                ref={videoRef}
                key={videoSrc}
                src={videoSrc}
                poster={photoSrc}
                autoPlay
                loop
                playsInline
                preload="auto"
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
                onError={() => setVideoError(true)}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ transform: "translateZ(0)", willChange: "transform" }}
              />
            ) : (
              <img
                src={photoSrc}
                alt={winnerName}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
          </div>

          {/* ── RIGHT / BOTTOM: Result Panel (no bg cards behind text) ── */}
          <div className="lg:col-span-6 p-2 sm:p-4 flex flex-col justify-center gap-5"
            style={{ animation: "fade-in 0.7s ease-out" }}>

          {/* Result Header + Video Controls */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LuSparkles size={14} style={{ color: accentColor }} />
                <span className="text-xs font-extrabold tracking-[3px] uppercase" style={{ color: accentColor }}>
                  {isWin ? "Mission Complete" : "Game Over"}
                </span>
              </div>

              {!videoError && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-video-audio-btn="true"
                    onClick={toggleVideoMute}
                    className="flex items-center gap-2 rounded-full px-3.5 py-1.5 glass-pill border border-white/20 hover:bg-white/15 text-xs font-bold text-white transition-all active:scale-95"
                  >
                    {isVideoMuted ? <LuVolumeX size={14} className="text-amber-400" /> : <LuVolume2 size={14} className="text-emerald-400" />}
                    <span>{autoplayBlockedAudio || isVideoMuted ? "Tap for Audio" : "Sound On"}</span>
                  </button>
                  <button
                    type="button"
                    aria-label={isVideoPlaying ? "Pause video" : "Play video"}
                    onClick={toggleVideoPlay}
                    className="w-8 h-8 rounded-full flex items-center justify-center glass-pill border border-white/20 hover:bg-white/15 text-white transition-all active:scale-95"
                  >
                    {isVideoPlaying ? <LuPause size={14} /> : <LuPlay size={14} />}
                  </button>
                </div>
              )}
            </div>

            <h1 className="font-black tracking-tight leading-none flex items-center gap-3 sm:gap-4" style={{
              fontSize: "clamp(34px, 5vw, 72px)",
              color: '#ffffff',
              textShadow: `0 4px 20px rgba(0,0,0,0.8), 0 0 40px ${accentColor}66`,
            }}>
              {isWin ? <IconTrophy size={46} color={accentColor} /> : <IconSkull size={46} color={accentColor} />}
              {winnerName} WINS!
            </h1>
          </div>

          {/* Satirical message (no bg card behind text) */}
          <div className="flex items-start gap-3 pl-3 py-1"
            style={{ borderLeft: `3px solid ${accentColor}` }}>
            <span className="text-2xl font-serif mt-0.5 leading-none" style={{ color: accentColor }}>&#8220;</span>
            <p className="text-sm sm:text-base italic tracking-wide text-white/90" style={{ lineHeight: 1.6 }}>{sarcasticMsg}</p>
          </div>

          {/* Photo + Score row */}
          <div className="flex items-center gap-5">
            {/* Character photo */}
            <div className="relative rounded-2xl overflow-hidden flex-shrink-0 flex items-center justify-center border border-white/15"
              style={{
                width: "clamp(96px, 20vw, 144px)", height: "clamp(96px, 20vw, 144px)",
              }}>
              <img key={photoSrc} src={photoSrc} alt="Result" className="w-full h-full object-cover animate-[fade-in_0.4s_ease-out]" />
            </div>

            {/* Score summary (no bg card behind text) */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-extrabold tracking-widest uppercase text-white/75">
                  Promises Collected
                </span>
                <span className="font-black tabular-nums leading-none tracking-tight text-white" style={{
                  fontSize: "clamp(32px, 7vw, 58px)",
                  textShadow: `0 4px 16px rgba(0,0,0,0.6)`,
                }}>
                  {score.toString().padStart(6, "0")}
                </span>
              </div>
              <div className="flex items-center gap-6 mt-3 pt-3 border-t border-white/10">
                <div className="flex flex-col">
                  <span className="text-[11px] tracking-widest uppercase text-white/60 font-bold mb-0.5">Winner</span>
                  <span className="text-sm font-extrabold text-white">{winnerName}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] tracking-widest uppercase text-white/60 font-bold mb-0.5">Eliminated</span>
                  <span className="text-sm font-semibold text-white/75">{loserName}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)" }} />

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3">
            {/* Replay */}
            <button
              onClick={() => { beep(900, "square", 0.07, 0.12); navigate("/game", { state: { character, difficulty } }); }}
              className="relative overflow-hidden rounded-2xl font-extrabold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 flex items-center justify-center gap-2.5 glass hover:bg-white/15 text-white"
              style={{ padding: "16px 20px" }}
            >
              <IconRefresh size={16} color="currentColor" />
              <span>REPLAY</span>
            </button>

            {/* Home */}
            <Link to="/"
              className="relative overflow-hidden rounded-2xl font-extrabold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 flex items-center justify-center gap-2.5 glass hover:bg-white/15 text-white"
              style={{ padding: "16px 20px", textDecoration: "none" }}
              onClick={() => beep(600, "sine", 0.05, 0.1)}
            >
              <IconHome size={16} color="currentColor" />
              <span>HOME</span>
            </Link>

            {/* Share */}
            <button
              onClick={() => { beep(700, "sine", 0.06, 0.1); handleScreenshotAndShare(); }}
              disabled={isSharing}
              className="col-span-2 relative overflow-hidden rounded-2xl font-black text-sm tracking-widest uppercase transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 group flex items-center justify-center gap-2.5 shadow-lg hover:shadow-2xl"
              style={{
                padding: "17px 20px",
                background: isWin
                  ? "linear-gradient(135deg, #0284c7, #0ea5e9)"
                  : "linear-gradient(135deg, #e11d48, #f43f5e)",
                border: "1px solid rgba(255,255,255,0.28)",
                color: "#fff",
                opacity: isSharing ? 0.7 : 1,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <IconShare size={17} color="white" />
              <span>{isSharing ? "CAPTURING..." : "SHARE SCORE"}</span>
            </button>

            {/* Instagram Story button */}
            <button
              onClick={handleInstaStory}
              disabled={isGeneratingStory}
              className="col-span-2 relative overflow-hidden rounded-2xl font-black text-xs sm:text-sm tracking-[2.5px] uppercase transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 group flex items-center justify-center gap-2.5"
              style={{
                padding: "16px 20px",
                background: "linear-gradient(135deg, rgba(225,48,108,0.32), rgba(131,58,180,0.32), rgba(253,29,29,0.22))",
                border: "1px solid rgba(225,48,108,0.55)",
                color: "white",
                opacity: isGeneratingStory ? 0.7 : 1,
              }}
              onMouseOver={e => !isGeneratingStory && (e.currentTarget.style.boxShadow = "0 0 40px rgba(225,48,108,0.35), 0 0 80px rgba(131,58,180,0.18)")}
              onMouseOut={e => (e.currentTarget.style.boxShadow = "none")}
            >
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(225,48,108,0.9), rgba(131,58,180,0.7), transparent)" }} />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <IconInstagram size={16} color="white" />
              <span>{isGeneratingStory ? "GENERATING..." : "ADD TO INSTAGRAM STORY"}</span>
            </button>
          </div>

          {/* Credits */}
          <p className="text-center text-xs font-medium tracking-[2px] uppercase text-white/70">
            AFTER 2014 &middot; Developed by{" "}
            <a href="https://github.com/shivang007-B" target="_blank" rel="noopener noreferrer" className="text-white font-bold underline decoration-white/30 underline-offset-4 hover:text-amber-300">
              Shivang Singhal
            </a>
          </p>
        </div>
        </div>
      </div>

      {/* ── Hidden share card ── */}
      <div ref={shareCardRef} aria-hidden style={{
        position: "fixed", left: "-9999px", top: 0,
        width: "380px", background: "#0a0a1a", padding: "36px",
        borderRadius: "24px", border: "1px solid rgba(255,255,255,0.12)",
        fontFamily: "'Outfit', sans-serif", boxShadow: "0 20px 40px rgba(0,0,0,0.8)",
      }}>
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div style={{ fontSize: "28px", fontWeight: 900, color: accentColor, marginBottom: "4px", letterSpacing: "-0.5px" }}>
            {isWin ? "YOU WIN!" : "GAME OVER"}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
          <div style={{ width: "160px", height: "160px", borderRadius: "24px", border: `1px solid ${accentColor}50`, background: "#050510" }}>
            <img src={photoSrc} alt="Result" style={{ width: "100%", height: "100%", objectFit: "contain", padding: "12px" }} crossOrigin="anonymous" />
          </div>
        </div>
        <div style={{ textAlign: "center", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "16px 0" }}>
          <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.4)", marginBottom: "6px", letterSpacing: "4px", fontWeight: 700 }}>
            PROMISES COLLECTED
          </div>
          <div style={{ fontSize: "40px", color: "#fff", fontWeight: 900, letterSpacing: "2px" }}>
            {score.toString().padStart(6, "0")}
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: "16px", fontSize: "9px", color: `${accentColor}aa`, letterSpacing: "2px", fontWeight: 700 }}>
          AFTER 2014 &middot; MODI HAI TOH MUMKIN HAI
        </div>
      </div>

      <ShareSheet isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} score={score} screenshotUrl={screenshotUrl} />

      {/* ── Instagram Story Preview Modal ── */}
      {showStoryModal && storyUrl && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.88)", backdropFilter: "blur(20px)" }}
          onClick={() => setShowStoryModal(false)}
        >
          <div
            className="relative flex flex-col items-center gap-5 w-full max-w-sm"
            onClick={e => e.stopPropagation()}
          >
            {/* Close x */}
            <button onClick={() => setShowStoryModal(false)}
              className="absolute -top-3 -right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all"
              style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <IconX size={14} color="rgba(255,255,255,0.7)" />
            </button>

            {/* Modal header */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#e1306c" }} />
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#833ab4" }} />
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#fd1d1d" }} />
              </div>
              <h2 className="text-base font-black tracking-[3px] uppercase text-white">Your Story Card</h2>
            </div>

            {/* Story preview — 9:16 thumbnail */}
            <div className="relative rounded-2xl overflow-hidden flex-shrink-0 shadow-2xl"
              style={{
                width: 195, height: 346,
                border: "1px solid rgba(225,48,108,0.4)",
                boxShadow: "0 0 60px rgba(225,48,108,0.25), 0 20px 60px rgba(0,0,0,0.6)",
              }}>
              <img src={storyUrl} alt="Story" className="w-full h-full object-cover" />
              {/* Instagram-style top UI overlay */}
              <div className="absolute top-0 left-0 right-0 flex items-center gap-1.5 px-2.5 pt-2">
                {[1,2,3].map(i => (
                  <div key={i} className="flex-1 h-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.5)" }} />
                ))}
              </div>
              <div className="absolute top-4 left-2.5 flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full" style={{ background: "linear-gradient(135deg, #fd1d1d, #833ab4, #e1306c)" }} />
                <span className="text-[8px] font-bold text-white">Your Story</span>
              </div>
            </div>

            {/* Developer chip row */}
            <div className="flex flex-col items-center gap-2 w-full">
              <p className="text-[11px] tracking-[2.5px] uppercase font-bold text-white/65">Developed by</p>
              <a
                href="https://github.com/shivang007-B"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full px-4 py-1.5 hover:brightness-125 transition-all"
                style={{ background: "rgba(225,48,108,0.18)", border: "1px solid rgba(225,48,108,0.45)" }}
              >
                <span className="text-xs font-black text-white">Shivang Singhal &middot; github.com/shivang007-B</span>
              </a>
            </div>

            {/* Share button */}
            <button onClick={doShare}
              className="w-full relative overflow-hidden rounded-2xl font-black text-sm tracking-[3px] uppercase group flex items-center justify-center gap-2.5"
              style={{
                padding: "18px",
                background: "linear-gradient(135deg, rgba(225,48,108,0.28), rgba(131,58,180,0.28), rgba(253,29,29,0.2))",
                border: "1px solid rgba(225,48,108,0.5)",
                color: "white",
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(225,48,108,0.9), rgba(131,58,180,0.7), transparent)" }} />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <IconInstagram size={16} color="white" />
              <span className="relative">Open in Instagram Stories</span>
            </button>

            {/* Download fallback */}
            <button onClick={() => { if (storyUrl) { const a = document.createElement("a"); a.href = storyUrl; a.download = "after2014_story.png"; a.click(); } }}
              className="flex items-center justify-center gap-1.5 text-xs font-semibold tracking-[2px] uppercase text-white/75 hover:text-white transition-all"
            >
              <IconDownload size={13} color="currentColor" />
              Download instead
            </button>

            {/* How-to steps (no bg card behind text) */}
            <div className="w-full pt-2 border-t border-white/10">
              <p className="text-[11px] font-black tracking-[2.5px] uppercase mb-2 text-white/70">How to post</p>
              {[
                "Tap 'Open in Instagram Stories' above",
                "Pick Instagram from share sheet",
                "Tap \"Add to Story\"",
                "Developed by Shivang Singhal (github.com/shivang007-B)",
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-2.5 py-1">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0"
                    style={{ background: "rgba(225,48,108,0.25)", color: "#f472b6" }}>{i + 1}</span>
                  <span className="text-xs text-white/80">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <SEOFooter />
    </div>
  );
};
