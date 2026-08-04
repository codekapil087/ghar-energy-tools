import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <section className="page-section" aria-label="Loading page">
      <div className="container loading-shell">
        <div className="loading-heading" aria-hidden="true">
          <span className="skeleton-block skeleton-kicker" />
          <span className="skeleton-block skeleton-heading" />
        </div>
        <div className="loading-grid">
          <Skeleton lines={3} label="Loading the first section" />
          <Skeleton lines={4} label="Loading the second section" />
          <Skeleton lines={3} label="Loading the third section" />
        </div>
      </div>
    </section>
  );
}
