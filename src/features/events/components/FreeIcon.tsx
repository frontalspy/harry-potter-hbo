import type { EventKey } from "../../../types";

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
} as const;

const ICONS: Record<EventKey, React.JSX.Element> = {
  season: (
    <g {...STROKE}>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 12l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="currentColor" />
    </g>
  ),
  premiere: (
    <g {...STROKE}>
      <rect x="6" y="12" width="36" height="24" />
      <path d="M6 13l18 14 18-14" />
      <circle cx="24" cy="28" r="4" fill="currentColor" />
    </g>
  ),
  generic: (
    <g {...STROKE}>
      <path d="M18 22h12v20H18zM12 42h24" />
      <path d="M24 5c6 7 6 12 0 13-6-1-6-6 0-13z" fill="currentColor" />
    </g>
  ),
  finale: (
    <path
      fill="currentColor"
      d="M24 4l14 16-14 24-14-24L24 4zm0 9l-6 8 6 13 6-13-6-8z"
    />
  ),
  discourse: (
    <g {...STROKE}>
      <path d="M6 8h36v24H22l-10 9v-9H6z" />
      <path d="M24 13v9M24 26v2" />
    </g>
  ),
};

interface FreeIconProps {
  event: EventKey;
}

export function FreeIcon({ event }: FreeIconProps): React.JSX.Element {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {ICONS[event]}
    </svg>
  );
}
