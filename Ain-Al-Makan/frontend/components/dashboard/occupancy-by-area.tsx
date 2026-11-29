// Temporary mock data. It will come from the backend later.
const areas = [
  { name: "Lab 1", people: 18, capacity: 22 },
  { name: "Hall A", people: 9, capacity: 20 },
  { name: "Library", people: 4, capacity: 20 },
];

export function OccupancyByArea() {
  return (
    <div className="neon-panel p-4">
      <h2 className="text-sm font-bold">Occupancy by Area</h2>

      <div className="mt-3 flex flex-col gap-4">
        {areas.map((area) => {
          // Fill percentage of the bar, capped at 100%
          const percent = Math.min(
            Math.round((area.people / area.capacity) * 100),
            100
          );

          return (
            <div key={area.name}>
              <div className="flex justify-between text-sm">
                <span>{area.name}</span>
                <span className="text-muted-foreground">
                  {area.people} / {area.capacity} people
                </span>
              </div>

              <div className="mt-1.5 h-2 rounded-full bg-muted">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-violet to-primary shadow-[0_0_10px_#d946ef]"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}