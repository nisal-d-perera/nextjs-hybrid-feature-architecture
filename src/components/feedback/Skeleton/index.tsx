export function Skeleton() {
  return (
    <div className="grid gap-4 p-6" role="status">
      <span className="sr-only">Loading records</span>
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="motion-safe:animate-pulse rounded-lg bg-hover h-11" />
      ))}
    </div>
  );
}
