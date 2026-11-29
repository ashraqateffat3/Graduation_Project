"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const areas = [
  { id: "LAB_01", name: "Lab 1", capacity: 24, factor: 0.85 },
  { id: "LAB_02", name: "Lab 2", capacity: 24, factor: 0.55 },
  { id: "HALL_A", name: "Lecture Hall A", capacity: 60, factor: 0.9 },
  { id: "LIB_01", name: "Library", capacity: 80, factor: 0.45 },
  { id: "GATE_01", name: "Main Gate", capacity: 30, factor: 0.3 },
];

const days = [
  { value: "0", label: "Today", shift: 0 },
  { value: "1", label: "Yesterday", shift: 2 },
  { value: "2", label: "2 days ago", shift: 4 },
];

const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

// Typical busyness through the day (0 to 1). Mock data only.
const pattern = [0.2, 0.55, 0.9, 1, 0.75, 0.6, 0.85, 0.7, 0.45, 0.25, 0.1];

function formatHour(h: number) {
  return `${String(h).padStart(2, "0")}:00`;
}

const selectClass =
  "h-10 rounded-lg border border-input bg-muted px-3 text-sm text-foreground outline-none transition-all focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring";

export default function OccupancyPage() {
  const [areaId, setAreaId] = useState(areas[0].id);
  const [day, setDay] = useState("0");

  const area = areas.find((a) => a.id === areaId) ?? areas[0];
  const dayInfo = days.find((d) => d.value === day) ?? days[0];

  const series = useMemo(
    () =>
      hours.map((h, i) => {
        // small deterministic variation so each area and day looks different
        const wobble = ((i * 7 + dayInfo.shift * 3 + area.capacity) % 5) / 20;
        const count = Math.max(
          0,
          Math.round(area.capacity * area.factor * (pattern[i] - 0.05 + wobble))
        );
        return { hour: h, count };
      }),
    [area, dayInfo]
  );

  const counts = series.map((p) => p.count);
  const peak = Math.max(...counts);
  const peakHour = series.find((p) => p.count === peak)?.hour ?? hours[0];
  const average = Math.round(counts.reduce((a, b) => a + b, 0) / counts.length);

  let entered = 0;
  let left = 0;
  series.forEach((p, i) => {
    if (i === 0) return;
    const diff = p.count - series[i - 1].count;
    if (diff > 0) entered += diff;
    else left += Math.abs(diff);
  });

  const chartMax = Math.max(peak, 1);

  const rows = series
    .map((p, i) => ({
      ...p,
      change: i === 0 ? 0 : p.count - series[i - 1].count,
      confidence: 0.86 + ((i * 3 + area.capacity) % 10) / 100,
    }))
    .reverse();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Occupancy History</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          How many people were in an area over the day, based on analysed
          videos.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="area" className="text-xs text-muted-foreground">
            Area
          </label>
          <select
            id="area"
            value={areaId}
            onChange={(e) => setAreaId(e.target.value)}
            className={selectClass}
          >
            {areas.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="day" className="text-xs text-muted-foreground">
            Day
          </label>
          <select
            id="day"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className={selectClass}
          >
            {days.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { title: "Peak", value: String(peak), hint: `at ${formatHour(peakHour)}`, tone: "text-primary" },
          { title: "Average", value: String(average), hint: "people per hour", tone: "text-accent" },
          { title: "Entered", value: String(entered), hint: "during the day", tone: "text-success" },
          { title: "Left", value: String(left), hint: "during the day", tone: "text-warning" },
        ].map((s) => (
          <Card key={s.title}>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{s.title}</p>
              <p className={cn("mt-1 text-3xl font-bold", s.tone)}>{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {area.name}, {dayInfo.label.toLowerCase()}
          </CardTitle>
          <CardDescription>
            People counted each hour. Capacity is {area.capacity}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="flex h-64 items-end gap-2 sm:gap-3"
            role="img"
            aria-label={`Hourly occupancy for ${area.name}. Peak of ${peak} people at ${formatHour(peakHour)}.`}
          >
            {series.map((p) => {
              const height = Math.max(4, Math.round((p.count / chartMax) * 100));
              const isPeak = p.count === peak;
              return (
                <div
                  key={p.hour}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  title={`${formatHour(p.hour)}: ${p.count} people`}
                >
                  <span
                    className={cn(
                      "text-xs",
                      isPeak ? "font-bold text-primary" : "text-muted-foreground"
                    )}
                  >
                    {p.count}
                  </span>
                  <div
                    className={cn(
                      "w-full rounded-t-md",
                      isPeak
                        ? "bg-primary shadow-[0_0_16px_rgba(217,70,239,0.5)]"
                        : "bg-accent/70"
                    )}
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[11px] text-muted-foreground">
                    {String(p.hour).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Hourly snapshots</CardTitle>
          <CardDescription>
            Each row is the count stored for that hour, latest first.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 font-medium">Time</th>
                <th className="py-2 font-medium">People</th>
                <th className="py-2 font-medium">Change</th>
                <th className="py-2 text-right font-medium">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.hour} className="border-b border-border/50 last:border-0">
                  <td className="py-3">{formatHour(r.hour)}</td>
                  <td className="py-3 font-semibold">{r.count}</td>
                  <td className="py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1",
                        r.change > 0 && "text-success",
                        r.change < 0 && "text-warning",
                        r.change === 0 && "text-muted-foreground"
                      )}
                    >
                      {r.change > 0 && <ArrowUpRight size={14} />}
                      {r.change < 0 && <ArrowDownRight size={14} />}
                      {r.change === 0 && <Minus size={14} />}
                      {Math.abs(r.change)}
                    </span>
                  </td>
                  <td className="py-3 text-right text-muted-foreground">
                    {Math.round(r.confidence * 100)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}