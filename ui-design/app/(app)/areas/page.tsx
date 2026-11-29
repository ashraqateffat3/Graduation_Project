"use client";

import { useMemo, useState } from "react";
import {
  Search,
  FlaskConical,
  Presentation,
  DoorOpen,
  Library,
  Video,
  Users,
  Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AreaType = "lab" | "hall" | "gate" | "library";
type AreaState = "empty" | "normal" | "crowded";

type Area = {
  id: string;
  name: string;
  building: string;
  type: AreaType;
  people: number;
  capacity: number;
  cameras: number;
  lastAnalysed: string;
  events: number;
};

const areas: Area[] = [
  { id: "LAB_01", name: "Lab 1", building: "Building A", type: "lab", people: 18, capacity: 24, cameras: 2, lastAnalysed: "10:15", events: 3 },
  { id: "LAB_02", name: "Lab 2", building: "Building A", type: "lab", people: 7, capacity: 24, cameras: 1, lastAnalysed: "10:15", events: 1 },
  { id: "HALL_A", name: "Lecture Hall A", building: "Building B", type: "hall", people: 52, capacity: 60, cameras: 2, lastAnalysed: "09:40", events: 0 },
  { id: "HALL_B", name: "Lecture Hall B", building: "Building B", type: "hall", people: 0, capacity: 60, cameras: 1, lastAnalysed: "09:40", events: 0 },
  { id: "LIB_01", name: "Library", building: "Main Building", type: "library", people: 14, capacity: 80, cameras: 3, lastAnalysed: "08:55", events: 2 },
  { id: "GATE_01", name: "Main Gate", building: "Entrance", type: "gate", people: 5, capacity: 30, cameras: 2, lastAnalysed: "08:55", events: 5 },
];

const filters: { value: "all" | AreaType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "lab", label: "Labs" },
  { value: "hall", label: "Halls" },
  { value: "library", label: "Library" },
  { value: "gate", label: "Gates" },
];

const typeIcon: Record<AreaType, React.ReactNode> = {
  lab: <FlaskConical size={20} />,
  hall: <Presentation size={20} />,
  gate: <DoorOpen size={20} />,
  library: <Library size={20} />,
};

const stateStyle: Record<
  AreaState,
  { label: string; badge: string; bar: string }
> = {
  empty: {
    label: "Empty",
    badge: "border-border bg-muted text-muted-foreground",
    bar: "bg-muted-foreground",
  },
  normal: {
    label: "Normal",
    badge: "border-success/50 bg-success/10 text-success",
    bar: "bg-accent",
  },
  crowded: {
    label: "Crowded",
    badge: "border-warning/50 bg-warning/10 text-warning",
    bar: "bg-primary",
  },
};

function getState(a: Area): AreaState {
  if (a.people === 0) return "empty";
  return a.people / a.capacity >= 0.8 ? "crowded" : "normal";
}

export default function AreasPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | AreaType>("all");

  const visible = useMemo(
    () =>
      areas.filter(
        (a) =>
          (filter === "all" || a.type === filter) &&
          a.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [query, filter]
  );

  const totalPeople = areas.reduce((sum, a) => sum + a.people, 0);
  const emptyCount = areas.filter((a) => a.people === 0).length;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Areas</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {totalPeople} people across {areas.length} areas, {emptyCount} empty.
          Counts come from the latest analysed video of each area.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search areas"
            aria-label="Search areas"
            className="h-10 w-full rounded-lg border border-input bg-muted pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={cn(
                "rounded-lg border border-border px-3.5 py-1.5 text-sm text-muted-foreground outline-none transition-all hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                filter === f.value &&
                  "border-primary bg-primary/15 text-white shadow-[0_0_14px_rgba(217,70,239,0.35)]"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center text-sm text-muted-foreground">
            No areas match your search. Try another name or clear the filter.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((area) => {
            const state = getState(area);
            const s = stateStyle[state];
            const pct = Math.min(100, Math.round((area.people / area.capacity) * 100));

            return (
              <Card key={area.id}>
                <CardContent className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet/20 text-violet">
                        {typeIcon[area.type]}
                      </div>
                      <div>
                        <h2 className="font-semibold">{area.name}</h2>
                        <p className="text-xs text-muted-foreground">
                          {area.building}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-xs font-medium",
                        s.badge
                      )}
                    >
                      {s.label}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold">{area.people}</span>
                      <span className="text-sm text-muted-foreground">
                        of {area.capacity} people
                      </span>
                    </div>
                    <div
                      className="mt-3 h-1.5 overflow-hidden rounded-full bg-border"
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${area.name} occupancy`}
                    >
                      <div
                        className={cn("h-full rounded-full", s.bar)}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Video size={14} />
                      {area.cameras} {area.cameras === 1 ? "camera" : "cameras"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={14} />
                      {area.events} {area.events === 1 ? "event" : "events"} today
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={14} />
                      Analysed at {area.lastAnalysed}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}