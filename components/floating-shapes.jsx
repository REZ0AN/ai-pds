const SHAPES = [
  { w: 500, h: 400, top: "8%",  left: "60%", from: "from-blue-600",   to: "to-purple-700", delay: "0s"   },
  { w: 350, h: 350, top: "50%", left: "10%", from: "from-cyan-500",   to: "to-blue-700",   delay: "1.5s" },
  { w: 400, h: 300, top: "75%", left: "65%", from: "from-violet-600", to: "to-pink-600",   delay: "0.8s" },
  { w: 280, h: 280, top: "30%", left: "35%", from: "from-indigo-500", to: "to-cyan-400",   delay: "2s"   },
];

export default function FloatingShapes({ scrollY }) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {SHAPES.map((s, i) => (
        <div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${s.from} ${s.to} blur-3xl animate-pulse opacity-20`}
          style={{
            width: s.w,
            height: s.h,
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
            transform: `translateY(${scrollY * (0.05 + i * 0.02)}px)`,
          }}
        />
      ))}
    </div>
  );
}