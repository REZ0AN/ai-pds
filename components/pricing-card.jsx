"use client";
import { useInView } from "@/hooks/use-in-view";
import { useAuth } from "@clerk/nextjs";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { useStoreUser } from "@/hooks/use-store-user";
export default function PricingCard({
  plan,
  id,
  price,
  features,
  featured,
  planId,
  btnText,
  setHovered,
  checkoutProps,
}) {
  const { isAuthenticated } = useStoreUser();
  const router = useRouter();
  const [ref, inView] = useInView();
  const { has } = useAuth();
  const isCurrentPlan = id ? has?.({ plan: id }) : false;
  const handlePopup = async () => {
    // not logged in  open sign in page
    if (isAuthenticated === false) { 
        
        router.push("/sign-in");
        return;
    }

    if (isCurrentPlan) return; // Don't open checkout for current plan

    try {
      if (window.Clerk && window.Clerk.__internal_openCheckout) {
        await window.Clerk.__internal_openCheckout({
          planId: planId,
          planPeriod: "month",
          subscriberType: "user",
          ...checkoutProps
        });
      }
    } catch (error) {
      console.error("Checkout error:", error);
    }
  };
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? "translateY(0) scale(1)"
          : "translateY(40px) scale(0.97)",
        transition: "opacity 1s ease, transform 1s ease",
      }}
      className={`relative rounded-3xl p-6 border transition-all duration-500 hover:scale-105 ${
        featured
          ? "bg-gradient-to-b from-blue-600/20 to-purple-600/10 border-blue-500/40 shadow-2xl shadow-blue-500/20"
          : "backdrop-blur-xl bg-white/5 border-white/10 hover:border-white/20"
      }`}


    >
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold whitespace-nowrap">
          MOST POPULAR
        </div>
      )}

      <div className="text-white/60 text-sm mb-2">{plan}</div>
      <div className="text-4xl font-black text-white mb-1">
        ${price}
        <span className="text-sm font-normal text-white/40">/mo</span>
      </div>

      <div className="border-t border-white/10 my-4" />

      <ul className="space-y-2 mb-6">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-white/60">
            <span className="text-cyan-400 text-xs">✦</span>
            {f}
          </li>
        ))}
      </ul>

      <Button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        variant={featured ? "primary" : "glass"}
        className={`w-full py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 ${
          featured
            ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/30"
            : "border border-white/20 text-white/70 hover:text-white hover:bg-white/5"
        }`}
        disabled={!planId}
        onClick={handlePopup}
      >
        {isCurrentPlan ? "Current Plan" : btnText}
      </Button>
    </div>
  );
}
