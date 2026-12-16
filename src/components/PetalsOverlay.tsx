import { useMemo } from "react";

interface PetalSpec {
  id: number;
  leftPct: number;
  delaySec: number;
  durationSec: number;
  sizePx: number;
  hue: "rose" | "marigold" | "cream";
}

/**
 * Lightweight ambient floating flower petals inspired by Vrindavan Raas.
 */
export function PetalsOverlay() {
  const petals = useMemo<PetalSpec[]>(
    () => [
      { id: 1, leftPct: 8, delaySec: 0, durationSec: 13, sizePx: 14, hue: "rose" },
      { id: 2, leftPct: 19, delaySec: 3.5, durationSec: 16, sizePx: 11, hue: "marigold" },
      { id: 3, leftPct: 33, delaySec: 1.8, durationSec: 14, sizePx: 13, hue: "rose" },
      { id: 4, leftPct: 48, delaySec: 5.2, durationSec: 17, sizePx: 12, hue: "cream" },
      { id: 5, leftPct: 64, delaySec: 2.1, durationSec: 15, sizePx: 15, hue: "rose" },
      { id: 6, leftPct: 77, delaySec: 6.4, durationSec: 13, sizePx: 11, hue: "marigold" },
      { id: 7, leftPct: 91, delaySec: 4.0, durationSec: 16, sizePx: 13, hue: "rose" },
    ],
    []
  );

  return (
    <div className="petals-overlay" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className={`petal petal--${p.hue}`}
          style={{
            left: `${p.leftPct}%`,
            width: `${p.sizePx}px`,
            height: `${p.sizePx * 0.72}px`,
            animationDelay: `${p.delaySec}s`,
            animationDuration: `${p.durationSec}s`,
          }}
        />
      ))}
    </div>
  );
}
