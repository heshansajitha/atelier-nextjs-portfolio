import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";

export function Icon({ icon, size = 16 }: { icon: Pick<IconDefinition, "icon">; size?: number }) {
  const [width, height, , , path] = icon.icon;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${width} ${height}`} fill="currentColor" aria-hidden="true" focusable="false" style={{ flex: "none" }}>
      <path d={Array.isArray(path) ? path.join("") : path} />
    </svg>
  );
}
