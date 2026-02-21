"use client";
import { useState, useRef, useCallback } from "react";
import { Button } from "./ui/button";
import Link from "next/link";
const TABS = ["Neural Remove", "Quantum Upscale", "Dream Compose"];

const TAB_CONTENT = [
  { before: "🌆 Cluttered Background", after: "✨ Clean Subject" },
  { before: "📷 480p Blurry",          after: "🔮 8K Crisp"      },
  { before: "🖼 Basic Photo",           after: "🎨 AI Artwork"    },
];

export default function HeroSection({ setHovered }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [tab, setTab]   = useState(0);
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - 0.5) *  18;
    const y = ((e.clientY - r.top)  / r.height - 0.5) * -18;
    setTilt({ x, y });
  }, []);

  const resetTilt = useCallback(() => setTilt({ x: 0, y: 0 }), []);

  return (
    <section className="min-h-screen flex items-center justify-center relative z-10 px-6 pt-24 pb-16">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* ── Left copy ── */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-medium mb-6 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Powered by StabilityAI
          </div>

          <h1 className="text-5xl lg:text-7xl font-black leading-none text-white mb-6">
            <span className="block">The Future</span>
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              of Image
            </span>
            <span className="block">Creation.</span>
          </h1>

          <p className="text-white/50 text-lg mb-8 leading-relaxed max-w-md">
            Neural-powered editing that thinks with you. Remove, upscale, generate — in milliseconds, not minutes.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="primary">
            <Link href="/dashboard">Experience the Magic →</Link>
            </Button>
            <Button
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              variant="outline"
            >
              Watch Demo
            </Button>
          </div>

          <div className="flex items-center gap-6 mt-10">
            {["2M+ Users", "4.9★ Rating", "50ms Avg"].map((s) => (
              <div key={s} className="text-xs text-white/40">{s}</div>
            ))}
          </div>
        </div>

        {/* ── Right 3-D card ── */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          style={{
            transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
            transition: tilt.x === 0 ? "transform 0.5s ease" : "transform 0.1s ease",
          }}
        >
          <div className="rounded-2xl backdrop-blur-2xl bg-white/5 border border-white/10 overflow-hidden shadow-2xl">
            {/* Tab bar */}
            <div className="flex border-b border-white/10 p-1.5 gap-1">
              {TABS.map((t, i) => (
                <button
                  key={t}
                  onClick={() => setTab(i)}
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                  className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-200 ${
                    tab === i
                      ? "bg-white/10 text-white font-medium"
                      : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Before / After */}
            <div className="grid grid-cols-2 gap-px bg-white/5 m-3 rounded-xl overflow-hidden">
              {(["before", "after"]).map((side) => (
                <div key={side} className="bg-slate-900/60 p-6 text-center">
                  <div className="text-xs text-white/30 uppercase tracking-widest mb-3">{side}</div>
                  <div className="text-3xl mb-2">{TAB_CONTENT[tab][side].split(" ")[0]}</div>
                  <div className="text-xs text-white/60">
                    {TAB_CONTENT[tab][side].split(" ").slice(1).join(" ")}
                  </div>
                </div>
              ))}
            </div>

            {/* Processing bar */}
            <div className="px-4 pb-4">
              <div className="flex justify-between text-xs text-white/30 mb-1.5">
                <span>Neural Processing</span>
                <span>100%</span>
              </div>
              <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 animate-pulse rounded-full" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}