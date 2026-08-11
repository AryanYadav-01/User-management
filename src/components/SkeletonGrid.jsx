// Shown while the initial user list request is in flight, so the layout
// doesn't jump once real cards arrive.
export default function SkeletonGrid({ count = 6 }) {
  return (
    <div className="user-grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div className="skeleton" style={{ width: 44, height: 44, borderRadius: "50%" }} />
            <div style={{ flex: 1 }}>
              <div className="skeleton skeleton-row" style={{ width: "70%", marginBottom: 6 }} />
              <div className="skeleton skeleton-row" style={{ width: "40%", height: 10 }} />
            </div>
          </div>
          <div className="skeleton skeleton-row" />
          <div className="skeleton skeleton-row" style={{ width: "80%" }} />
          <div className="skeleton skeleton-row" style={{ width: "60%" }} />
        </div>
      ))}
    </div>
  );
}
