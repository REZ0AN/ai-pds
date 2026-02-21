"use client";
import React from "react";
import PricingCard from "@/components/pricing-card";
const PLANS = [
  {
    plan: "Free",
    id: "free_user",
    price: 0,
    features: [
      "Maximum 3 Projects",
      "Per Month 5 Exports",
      "Basic Crop & Resize",
      "Color Adjustments",
      "Standard Resolution",
    ],
    featured: false,
    planId: "",
    btnText: "Start Free",
  },
  {
    plan: "Pro",
    id: "pro",
    price: 59,
    features: [
      "Including Free Features",
      "Unlimited Projects",
      "Unlimited Exports",
      "All AI Features",
      "All Editing Tools",
    ],
    featured: true,
    planId: "cplan_39zKXGJiBbjJkia2uyhgaCepBIt",
    btnText: "Unleash Power",
  },
];

const PricingSection = ({ setHovered }) => {
  return (
    <section id="pricing" className="relative z-10 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black text-white mb-3">
            Simple Pricing
          </h2>
          <p className="text-white/40 text-sm">
            Unlock the full power of AI editing.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 items-start">
          {PLANS.map((p) => (
            <PricingCard
              key={p.plan}
              {...p}
              checkoutProps={{
                appearance: {
                  elements: {
                    drawerRoot: {
                      zIndex: 999999999,
                    },
                  },
                },
              }}
              setHovered={setHovered}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
