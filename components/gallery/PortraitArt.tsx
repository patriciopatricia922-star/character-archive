import { memo, useState } from "react";
import type { PortraitData } from "../../data/portraits";

type Props = { data: PortraitData; seed: number };

// Renders real artwork if provided, otherwise a painted-style placeholder silhouette.
// Memoised: Gallery re-renders on every hover change and renders this ~30 times for the wall plus once per
// portrait; the props (a stable data object and a number) rarely change, so those renders can be skipped.
function PortraitArt({ data, seed }: Props) {
  // A missing or broken file falls back to the same painted silhouette used when no image is given, so the
  // frame never shows a broken-image icon. Remembering the failed URL (not a flag) lets a new image retry.
  const [failedImage, setFailedImage] = useState<string | null>(null);
  if (data.image && failedImage !== data.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={data.image}
        alt={data.alt ?? ""}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="pf-art"
        onContextMenu={(event) => event.preventDefault()}
        onDragStart={(event) => event.preventDefault()}
        onError={() => setFailedImage(data.image ?? null)}
      />
    );
  }
  const hue = 22 + (seed % 5) * 6;
  const light = 20 + (seed % 3) * 3;
  const head = 17 + (seed % 3) * 2;
  return (
    <svg
      viewBox="0 0 100 133"
      className="pf-art"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
    >
      <rect width="100" height="133" fill={`hsl(${hue} 32% ${light}%)`} />
      <circle cx="50" cy="56" r={head} fill="#1c120b" />
      <path d="M12 133 Q16 88 50 82 Q84 88 88 133Z" fill="#1c120b" />
    </svg>
  );
}

export default memo(PortraitArt);