const detections = [
  { label: "Person 0.94", left: "18%", top: "20%", w: "14%", h: "55%", color: "success" },
  { label: "Laptop 0.88", left: "55%", top: "52%", w: "16%", h: "26%", color: "accent" },
] as const;

const boxColors = {
  success: "border-success text-success",
  accent: "border-accent text-accent",
};

export function LiveView() {
  return (
    <div className="neon-panel p-4">
      <div className="flex items-center justify-between text-sm">
        <h2 className="font-bold">Live View - Lab 1</h2>
        <span className="flex items-center gap-1.5 text-xs text-danger">
          <span className="h-2 w-2 animate-pulse rounded-full bg-danger shadow-[0_0_8px_#fb3b6b]" />
          REC
        </span>
      </div>

      <div className="relative mt-3 h-72 overflow-hidden rounded-lg bg-gradient-to-br from-[#1a1240] to-card">
        {detections.map((d) => (
          <div
            key={d.label}
            className={`absolute rounded border-2 text-[11px] ${boxColors[d.color]}`}
            style={{ left: d.left, top: d.top, width: d.w, height: d.h }}
          >
            <span className="bg-background/70 px-1">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}