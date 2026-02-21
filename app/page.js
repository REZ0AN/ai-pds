"use client";

import { useState } from "react";

import { useMousePosition } from "@/hooks/use-mouse-position";
import { useScrollY } from "@/hooks/use-parallax";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CustomCursor from "@/components/custom-cursor";
import FloatingShapes from "@/components/floating-shapes";
import HeroSection from "@/components/hero-section";
import FeatureCard from "@/components/feature-card";
import StatsSection from "@/components/stats-section";

import PricingSection from "@/components/pricing-section";

// ─── static data ────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: "⚡",
    title: "Neural Background Removal",
    desc: "Sub-50ms intelligent segmentation with hair-strand precision across any subject.",
    delay: 0,
  },
  {
    icon: "🔮",
    title: "Quantum Upscaling",
    desc: "Hallucinate real detail at 8× resolution using latent diffusion upsampling.",
    delay: 100,
  },
  {
    icon: "🧠",
    title: "Dream Composition",
    desc: "Describe in natural language. Watch your vision materialize in real-time.",
    delay: 200,
  },
  {
    icon: "🎨",
    title: "Style Alchemy",
    desc: "Transfer any artistic style while preserving semantic content and structure.",
    delay: 300,
  },
  {
    icon: "✨",
    title: "Object Teleportation",
    desc: "Move, duplicate, or vanish objects with context-aware inpainting.",
    delay: 400,
  },
  {
    icon: "🌊",
    title: "Noise Sculptor",
    desc: "Denoise, sharpen, and enhance with adaptive perceptual algorithms.",
    delay: 500,
  },
];

// ─── page ────────────────────────────────────────────────────────────────────

export default function Page() {
  const [hovered, setHovered] = useState(false);
  const mousePos = useMousePosition();
  const scrollY = useScrollY();

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Global overlays */}
      <CustomCursor pos={mousePos} hovered={hovered} />
      <FloatingShapes scrollY={scrollY} />

      {/* ── Hero ── */}
      <HeroSection setHovered={setHovered} />

      {/* ── Features ── */}
      <section id="features" className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-white mb-3">
              Capabilities
            </h2>
            <p className="text-white/40 max-w-md mx-auto text-sm">
              Powered by next-gen neural architectures that redefine what's
              possible.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <FeatureCard key={f.title} {...f} setHovered={setHovered} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <StatsSection />

      {/* ── Pricing ── */}
      <PricingSection
        setHovered={setHovered}
      />

      {/* ── Footer CTA ── */}
      <section className="relative z-10 py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl font-black text-white mb-4">
            Ready to{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              transcend
            </span>
            ?
          </h2>
          <p className="text-white/40 mb-8 text-sm">
            Join 2 million creators already living in the future.
          </p>
          <Link href="/editor">
            <Button
              variant="footerBtn"
              size="lg"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              Start Creating — It's Free
            </Button>
          </Link>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/5 py-8 px-6 text-center text-white/20 text-xs">
        © 2025 AI PDS — The future of image creation
      </footer>
    </div>
  );
}
