const shapes = [
  { size: 60,  br: "50%",  bg: "rgba(255,182,193,0.12)",  border: "rgba(255,182,193,0.15)",  top:  8, left:  5, rot:  15, dur: 12 },
  { size: 40,  br: "8px",  bg: "rgba(200,180,255,0.1)",   border: "rgba(200,180,255,0.12)",  top: 25, left: 85, rot: -20, dur: 15 },
  { size: 80,  br: "0",    bg: "rgba(255,218,233,0.15)",  border: "rgba(255,218,233,0.18)",  top: 45, left: 10, rot:  30, dur: 18 },
  { size: 50,  br: "50%",  bg: "rgba(180,220,255,0.08)",  border: "rgba(180,220,255,0.1)",   top: 65, left: 90, rot: -10, dur: 14 },
  { size: 70,  br: "8px",  bg: "rgba(255,200,220,0.12)",  border: "rgba(255,200,220,0.15)",  top: 15, left: 50, rot:  25, dur: 16 },
  { size: 35,  br: "0",    bg: "rgba(220,200,255,0.1)",   border: "rgba(220,200,255,0.12)",  top: 75, left: 30, rot: -35, dur: 13 },
  { size: 90,  br: "50%",  bg: "rgba(255,230,240,0.14)",  border: "rgba(255,230,240,0.16)",  top: 35, left: 70, rot:  10, dur: 17 },
  { size: 45,  br: "8px",  bg: "rgba(200,230,255,0.08)",  border: "rgba(200,230,255,0.1)",   top: 55, left: 15, rot: -25, dur: 11 },
];

export default function FloatingShapes() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {shapes.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: s.size,
            height: s.size,
            borderRadius: s.br,
            background: s.bg,
            border: `2px solid ${s.border}`,
            top: `${s.top}%`,
            left: `${s.left}%`,
            transform: `rotate(${s.rot}deg)`,
            animation: `floatShape ${s.dur}s ease-in-out infinite`,
            animationDelay: `${i * -2}s`,
          }}
        />
      ))}
    </div>
  );
}
