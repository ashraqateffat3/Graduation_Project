import { cn } from "@/lib/utils";

const tones = {
  success: "text-success [text-shadow:0_0_12px_rgba(52,211,153,0.6)]",
  primary: "text-primary [text-shadow:0_0_12px_rgba(217,70,239,0.6)]",
  accent: "text-accent [text-shadow:0_0_12px_rgba(34,211,238,0.6)]",
  warning: "text-warning [text-shadow:0_0_12px_rgba(251,191,36,0.6)]",
};

type StatCardProps = {
  title: string;
  value: string;
  hint: string;
  tone: keyof typeof tones;
};

export function StatCard({ title, value, hint, tone }: StatCardProps) {
  return (
    <div className="neon-panel p-4">
      <p className="text-xs text-muted-foreground">{title}</p>
      <p className={cn("mt-1.5 text-3xl font-bold", tones[tone])}>{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}