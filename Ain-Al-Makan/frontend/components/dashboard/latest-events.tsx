const events = [
  { title: "Person entered Lab 2", source: "CAM_LAB_02", time: "14:03", level: "success" },
  { title: "Restricted area entry", source: "Server Room", time: "14:17", level: "danger" },
  { title: "After-hours presence", source: "Library", time: "13:58", level: "warning" },
  { title: "Person left Lab 1", source: "CAM_LAB_01", time: "13:41", level: "accent" },
] as const;

const dotColors = {
  success: "bg-success shadow-[0_0_8px_#34d399]",
  danger: "bg-danger shadow-[0_0_8px_#fb3b6b]",
  warning: "bg-warning shadow-[0_0_8px_#fbbf24]",
  accent: "bg-accent shadow-[0_0_8px_#22d3ee]",
};

export function LatestEvents() {
  return (
    <div className="neon-panel p-4">
      <h2 className="text-sm font-bold">Latest Events</h2>

      <ul className="mt-2">
        {events.map((e) => (
          <li
            key={e.title}
            className="flex items-center gap-3 border-b border-border py-3 last:border-b-0"
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${dotColors[e.level]}`} />
            <div className="flex-1 text-sm">
              <p>{e.title}</p>
              <p className="text-xs text-muted-foreground">{e.source}</p>
            </div>
            <span className="text-xs text-muted-foreground">{e.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}