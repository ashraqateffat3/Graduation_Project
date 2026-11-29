"use client";

import { useRef, useState } from "react";
import {
  UploadCloud,
  FileVideo,
  X,
  CheckCircle2,
  Loader2,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type JobStatus = "queued" | "processing" | "completed" | "failed";

type Job = {
  id: string;
  fileName: string;
  area: string;
  status: JobStatus;
  progress: number;
  note?: string;
};

const areas = [
  "Lab 1",
  "Lab 2",
  "Lecture Hall A",
  "Lecture Hall B",
  "Library",
  "Main Gate",
];

const initialJobs: Job[] = [
  {
    id: "job-1",
    fileName: "lab1_morning.mp4",
    area: "Lab 1",
    status: "processing",
    progress: 64,
    note: "Tracking people",
  },
  {
    id: "job-2",
    fileName: "main_gate_evening.mp4",
    area: "Main Gate",
    status: "completed",
    progress: 100,
    note: "28 events found",
  },
  {
    id: "job-3",
    fileName: "library_night.mp4",
    area: "Library",
    status: "queued",
    progress: 0,
    note: "Waiting to start",
  },
  {
    id: "job-4",
    fileName: "hall_b_clip.avi",
    area: "Lecture Hall B",
    status: "failed",
    progress: 12,
    note: "Unsupported video codec",
  },
];

const statusStyle: Record<
  JobStatus,
  { label: string; className: string; bar: string; icon: React.ReactNode }
> = {
  queued: {
    label: "Queued",
    className: "border-warning/50 bg-warning/10 text-warning",
    bar: "bg-warning",
    icon: <Clock size={14} />,
  },
  processing: {
    label: "Processing",
    className: "border-accent/50 bg-accent/10 text-accent",
    bar: "bg-accent",
    icon: <Loader2 size={14} className="animate-spin" />,
  },
  completed: {
    label: "Completed",
    className: "border-success/50 bg-success/10 text-success",
    bar: "bg-success",
    icon: <CheckCircle2 size={14} />,
  },
  failed: {
    label: "Failed",
    className: "border-danger/50 bg-danger/10 text-danger",
    bar: "bg-danger",
    icon: <AlertTriangle size={14} />,
  },
};

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export default function UploadPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [area, setArea] = useState("");
  const [dragging, setDragging] = useState(false);
  const [jobs, setJobs] = useState<Job[]>(initialJobs);

  const canSubmit = Boolean(file && area);

  function pickFile(f: File | undefined) {
    if (f && f.type.startsWith("video/")) setFile(f);
  }

  function handleSubmit() {
    if (!file || !area) return;
    setJobs((prev) => [
      {
        id: `job-${Date.now()}`,
        fileName: file.name,
        area,
        status: "queued",
        progress: 0,
        note: "Waiting to start",
      },
      ...prev,
    ]);
    setFile(null);
    setArea("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Upload Video</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload a recorded video and choose the area it was filmed in. Results
          appear with the time of the recording, not as live data.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* Upload form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">New analysis</CardTitle>
            <CardDescription>MP4, AVI or MOV. Up to 2 GB.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {file ? (
              <div className="flex items-center gap-3 rounded-lg border border-primary/60 bg-primary/10 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                  <FileVideo size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatSize(file.size)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Remove file"
                  onClick={() => {
                    setFile(null);
                    if (inputRef.current) inputRef.current.value = "";
                  }}
                >
                  <X size={18} />
                </Button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  pickFile(e.dataTransfer.files?.[0]);
                }}
                className={cn(
                  "flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border px-6 py-10 text-center outline-none transition-all hover:border-accent hover:bg-accent/5 focus-visible:ring-2 focus-visible:ring-ring",
                  dragging &&
                    "border-accent bg-accent/10 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                )}
              >
                <UploadCloud size={36} className="text-accent" />
                <div>
                  <p className="text-sm font-semibold">
                    Drop a video here, or click to browse
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    One video per analysis
                  </p>
                </div>
              </button>
            )}

            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => pickFile(e.target.files?.[0])}
            />

            <div className="flex flex-col gap-2">
              <label htmlFor="area" className="text-sm font-medium">
                Area
              </label>
              <select
                id="area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="h-11 rounded-lg border border-input bg-muted px-3 text-sm text-foreground outline-none transition-all focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="" disabled>
                  Select where this was recorded
                </option>
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <Button
              size="lg"
              disabled={!canSubmit}
              onClick={handleSubmit}
              className="w-full"
            >
              <UploadCloud size={18} />
              Start analysis
            </Button>
          </CardContent>
        </Card>

        {/* Analysis queue */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">Analysis queue</CardTitle>
            <CardDescription>
              {jobs.length} videos, newest first
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {jobs.map((job) => {
              const s = statusStyle[job.status];
              return (
                <div
                  key={job.id}
                  className="rounded-lg border border-border bg-muted/40 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <FileVideo
                        size={20}
                        className="shrink-0 text-muted-foreground"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {job.fileName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {job.area}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
                        s.className
                      )}
                    >
                      {s.icon}
                      {s.label}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <div
                      className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"
                      role="progressbar"
                      aria-valuenow={job.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className={cn("h-full rounded-full", s.bar)}
                        style={{ width: `${job.progress}%` }}
                      />
                    </div>
                    <span className="w-9 text-right text-xs text-muted-foreground">
                      {job.progress}%
                    </span>
                  </div>

                  {job.note && (
                    <p
                      className={cn(
                        "mt-2 text-xs",
                        job.status === "failed"
                          ? "text-danger"
                          : "text-muted-foreground"
                      )}
                    >
                      {job.note}
                    </p>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}