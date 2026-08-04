export function Skeleton({
  lines = 3,
  label = "Loading content"
}: {
  lines?: number;
  label?: string;
}) {
  return (
    <div className="skeleton-card" role="status" aria-label={label}>
      <span className="skeleton-block skeleton-title" aria-hidden="true" />
      {Array.from({ length: lines }, (_, index) => (
        <span
          className="skeleton-block skeleton-line"
          aria-hidden="true"
          key={index}
        />
      ))}
    </div>
  );
}
