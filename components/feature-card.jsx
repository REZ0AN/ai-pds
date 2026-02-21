import { useInView } from "@/hooks/use-in-view";

export default function FeatureCard({ icon, title, desc, delay = 0, setHovered }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
      className="rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 p-6 hover:bg-white/[0.08] hover:border-white/20 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group"
    >
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-white font-bold mb-2 group-hover:text-blue-300 transition-colors">{title}</h3>
      <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}