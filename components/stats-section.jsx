import { useInView }  from "@/hooks/use-in-view";
import { useCounter } from "@/hooks/use-counter";

const STATS = [
  { target: 2000000, suffix: "+", label: "Images Processed", format: (n) => (n / 1000000).toFixed(1) + "M" },
  { target: 99,      suffix: "%", label: "Accuracy Rate",    format: (n) => n                              },
  { target: 50,      suffix: "ms",label: "Avg Processing",   format: (n) => n                              },
  { target: 4,       suffix: "K", label: "Max Output Res",   format: (n) => n                              },
];

function StatItem({ target, suffix, label, format, active }) {
  const count = useCounter(target, 1800, active);
  return (
    <div className="text-center">
      <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-1">
        {format(count)}{suffix}
      </div>
      <div className="text-white/40 text-xs tracking-wide">{label}</div>
    </div>
  );
}

export default function StatsSection() {
  const [ref, inView] = useInView();

  return (
    <section ref={ref} className="relative z-10 py-20 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s) => (
          <StatItem key={s.label} {...s} active={inView} />
        ))}
      </div>
    </section>
  );
}