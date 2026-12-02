import { memo, useState } from "react";
import type { PortraitData } from "../../data/portraits";

type Props = { data: PortraitData; seed: number };

// Renders real artwork if provided; entries without artwork intentionally remain dark and empty.
// Memoised: Gallery re-renders on every hover change and renders this ~30 times for the wall plus once per
// portrait; the props (a stable data object and a number) rarely change, so those renders can be skipped.
function PortraitArt({ data }: Props) {
  // A missing or broken file leaves the opening dark instead of showing a generic illustration or broken icon.
  // Remembering the failed URL (not a flag) lets a new image retry.
  const [failedImage, setFailedImage] = useState<string | null>(null);
  if (data.image && failedImage !== data.image) {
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
  return <span className="pf-art pf-art-empty" aria-hidden="true" />;
}

export default memo(PortraitArt);