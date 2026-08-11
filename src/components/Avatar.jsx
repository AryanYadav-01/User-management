// Deterministic "identity color" per user — the same name always
// produces the same hue, so avatars stay stable across reloads
// without storing a color anywhere.
const PALETTE = [
  "#0f7a6b",
  "#2d63c8",
  "#a8548a",
  "#b5791f",
  "#3f6b4f",
  "#6a5acd",
  "#c8462f",
  "#0b8fac",
];

function colorForName(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

function initials(name) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "?";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export default function Avatar({ name, size = 44 }) {
  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: colorForName(name || "?"),
      }}
      aria-hidden="true"
    >
      {initials(name || "?")}
    </div>
  );
}
