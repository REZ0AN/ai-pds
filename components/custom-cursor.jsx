export default function CustomCursor({ pos, hovered }) {
  return (
    <>
      <div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full bg-blue-500 mix-blend-screen"
        style={{
          width: hovered ? 40 : 12,
          height: hovered ? 40 : 12,
          transform: `translate(${pos.x - (hovered ? 20 : 6)}px, ${pos.y - (hovered ? 20 : 6)}px)`,
          transition: "width 0.2s, height 0.2s, transform 0.1s ease-out",
          opacity: 0.85,
        }}
      />
      <div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full border border-blue-400"
        style={{
          width: 32,
          height: 32,
          transform: `translate(${pos.x - 16}px, ${pos.y - 16}px)`,
          transition: "transform 0.12s ease-out",
          opacity: 0.4,
        }}
      />
    </>
  );
}