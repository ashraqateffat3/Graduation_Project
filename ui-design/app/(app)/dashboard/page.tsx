import { StatCard } from "@/components/dashboard/stat-card";
import { LatestEvents } from "@/components/dashboard/latest-events";
import { LiveView } from "@/components/dashboard/live-view";
import { OccupancyByArea } from "@/components/dashboard/occupancy-by-area";

const stats = [
  { title: "Active Cameras", value: "4 / 5", hint: "1 offline", tone: "success" },
  { title: "Last Entry", value: "14:03", hint: "Lab 2", tone: "primary" },
  { title: "Most Crowded", value: "Lab 1", hint: "18 people", tone: "accent" },
  { title: "Events Today", value: "28", hint: "+12% vs yesterday", tone: "warning" },
] as const;

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LiveView />
        </div>
        <LatestEvents />
      </div>
        <OccupancyByArea />
    </div>
  );
}