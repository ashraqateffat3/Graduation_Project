"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  ShieldAlert,
  Moon,
  MoveHorizontal,
  UserX,
  Video,
  Clock,
  CheckCheck,
  Undo2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type EventType =
  | "restricted_area_entry"
  | "after_hours_presence"
  | "line_crossing"
  | "empty_area_presence";

type Severity = "high" | "medium" | "low";

type SecurityEvent = {
  id: string;
  type: EventType;
  area: string;
  camera: string;
  recordedAt: string;
  trackId: number;
  confidence: number;
  severity: Severity;
  reviewed: boolean;
};

const initialEvents: SecurityEvent[] = [
  { id: "EVT-0128", type: "restricted_area_entry", area: "Lab 1", camera: "CAM_LAB_01", recordedAt: "Today, 14:35", trackId: 12, confidence: 0.94, severity: "high", reviewed: false },
  { id: "EVT-0127", type: "after_hours_presence", area: "Library", camera: "CAM_LIB_01", recordedAt: "Today, 21:42", trackId: 4, confidence: 0.91, severity: "high", reviewed: false },
  { id: "EVT-0126", type: "line_crossing", area: "Main Gate", camera: "CAM_GATE_01", recordedAt: "Today, 14:21", trackId: 31, confidence: 0.88, severity: "low", reviewed: true },
  { id: "EVT-0125", type: "empty_area_presence", area: "Lecture Hall B", camera: "CAM_HALL_B", recordedAt: "Today, 12:48", trackId: 7, confidence: 0.83, severity: "medium", reviewed: false },
  { id: "EVT-0124", type: "line_crossing", area: "Lab 2", camera: "CAM_LAB_02", recordedAt: "Today, 14:03", trackId: 19, confidence: 0.9, severity: "low", reviewed: true },
  { id: "EVT-0123", type: "restricted_area_entry", area: "Lab 2", camera: "CAM_LAB_02", recordedAt: "Yesterday, 18:10", trackId: 22, confidence: 0.79, severity: "medium", reviewed: false },
];

const typeMeta: Record<
  EventType,
  { label: string; description: string; icon: React.ReactNode }
> = {
  restricted_area_entry: {
    label: "Restricted area entry",
    description: "A person entered a restricted zone",
    icon: <ShieldAlert size={20} />,
  },
  after_hours_presence: {
    label: "After-hours presence",
    description: "A person was inside outside allowed hours",
    icon: <Moon size={20} />,
  },
  line_crossing: {
    label: "Line crossing",
    description: "A person crossed a virtual line",
    icon: <MoveHorizontal size={20} />,
  },
  empty_area_presence: {
    label: "Presence in empty area",
    description: "A person appeared where nobody should be",
    icon: <UserX size={20} />,
  },
};

const severityStyle: Record<
  Severity,
  { label: string; badge: string; icon: string }
> = {
  high: {
    label: "High",
    badge: "border-danger/50 bg-danger/10 text-danger",
    icon: "bg-danger/15 text-danger",
  },
  medium: {
    label: "Medium",
    badge: "border-warning/50 bg-warning/10 text-warning",
    icon: "bg-warning/15 text-warning",
  },
  low: {
    label: "Low",
    badge: "border-accent/50 bg-accent/10 text-accent",
    icon: "bg-accent/15 text-accent",
  },
};

const filters: { value: "all" | EventType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "restricted_area_entry", label: "Restricted area" },
  { value: "after_hours_presence", label: "After hours" },
  { value: "line_crossing", label: "Line crossing" },
  { value: "empty_area_presence", label: "Empty area" },
];

function EventsContent({ initialQuery }: { initialQuery: string }) {
  const [events, setEvents] = useState<SecurityEvent[]>(initialEvents);
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<"all" | EventType>("all");
  const [unreviewedOnly, setUnreviewedOnly] = useState(false);

  const visible = useMemo(
    () =>
      events.filter((e) => {
        const q = query.trim().toLowerCase();
        const matchesQuery =
          q === "" ||
          e.area.toLowerCase().includes(q) ||
          e.camera.toLowerCase().includes(q) ||
          e.id.toLowerCase().includes(q);
        return (
          matchesQuery &&
          (filter === "all" || e.type === filter) &&
          (!unreviewedOnly || !e.reviewed)
        );
      }),
    [events, query, filter, unreviewedOnly]
  );

  const unreviewed = events.filter((e) => !e.reviewed).length;
  const highCount = events.filter((e) => e.severity === "high" && !e.reviewed).length;

  function toggleReviewed(id: string) {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, reviewed: !e.reviewed } : e))
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Events</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {unreviewed} events need review, {highCount} of them high severity.
          Times show when the video was recorded.
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by area, camera or ID"
            aria-label="Search events"
            className="h-10 w-full rounded-lg border border-input bg-muted pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by event type">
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
          <button
            type="button"
            onClick={() => setUnreviewedOnly((v) => !v)}
            aria-pressed={unreviewedOnly}
            className={cn(
              "rounded-lg border border-border px-3.5 py-1.5 text-sm text-muted-foreground outline-none transition-all hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
              unreviewedOnly &&
                "border-accent bg-accent/10 text-accent shadow-[0_0_12px_rgba(34,211,238,0.35)]"
            )}
          >
            Needs review
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center text-sm text-muted-foreground">
            No events match these filters. Clear the search or choose another
            type.
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((event) => {
            const meta = typeMeta[event.type];
            const sev = severityStyle[event.severity];

            return (
              <Card
                key={event.id}
                className={cn(event.reviewed && "opacity-70")}
              >
                <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center">
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
                      sev.icon
                    )}
                  >
                    {meta.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold">{meta.label}</h2>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-xs font-medium",
                          sev.badge
                        )}
                      >
                        {sev.label}
                      </span>
                      {event.reviewed && (
                        <span className="inline-flex items-center gap-1 text-xs text-success">
                          <CheckCheck size={14} />
                          Reviewed
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {meta.description} in {event.area}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} />
                        {event.recordedAt}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Video size={14} />
                        {event.camera}
                      </span>
                      <span>Track {event.trackId}</span>
                      <span>{event.id}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 md:flex-col md:items-end md:justify-center">
                    <div className="text-right">
                      <p className="text-xl font-bold">
                        {Math.round(event.confidence * 100)}%
                      </p>
                      <p className="text-xs text-muted-foreground">confidence</p>
                    </div>
                    <Button
                      variant={event.reviewed ? "ghost" : "outline"}
                      size="sm"
                      onClick={() => toggleReviewed(event.id)}
                    >
                      {event.reviewed ? (
                        <>
                          <Undo2 size={14} />
                          Reopen
                        </>
                      ) : (
                        <>
                          <CheckCheck size={14} />
                          Mark reviewed
                        </>
                      )}
                    </Button>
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

function EventsWithSearch() {
  const q = useSearchParams().get("q") ?? "";
  // key makes the page update when the header search runs while already on /events
  return <EventsContent key={q} initialQuery={q} />;
}

export default function EventsPage() {
  return (
    <Suspense>
      <EventsWithSearch />
    </Suspense>
  );
}