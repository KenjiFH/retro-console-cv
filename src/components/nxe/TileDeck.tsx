import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { Tile } from "@/data/portfolio";
import { TileIcon } from "./TileIcon";
import { useIsMobile } from "@/hooks/use-mobile";


const spring = { type: "spring" as const, stiffness: 420, damping: 36, mass: 0.9 };

function useViewportWidth() {
  const [w, setW] = useState(() =>
    typeof window === "undefined" ? 1280 : window.innerWidth,
  );
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return w;
}

function TileFace({ tile, active }: { tile: Tile; active: boolean }) {
  return (
    <div className="tile-face relative size-full overflow-hidden rounded-[10px]">
      <div className="tile-gloss pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, oklch(1 0 0 / 0.18) 0 12px, transparent 13px), radial-gradient(circle at 72% 62%, oklch(1 0 0 / 0.12) 0 22px, transparent 23px), radial-gradient(circle at 45% 85%, oklch(1 0 0 / 0.1) 0 30px, transparent 31px)",
        }}
      />
      <div className="relative flex size-full flex-col items-center justify-center px-6">
        <TileIcon name={tile.icon} size={active ? 108 : 84} />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 text-left">
        <p className="text-shadow-nxe break-words text-[1.15rem] font-semibold leading-tight text-white">
          {tile.title}
        </p>
      </div>

      {active && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/90 shadow-[0_0_18px_oklch(1_0_0/0.9)]" />
      )}
    </div>
  );
}

type Props = {
  tiles: Tile[];
  index: number;
  onFocus: (i: number) => void;
  onOpen: () => void;
};

export function TileDeck({ tiles, index, onFocus, onOpen }: Props) {
  const isMobile = useIsMobile();
  const vw = useViewportWidth();
  // Tile width matches the old clamp(220px, 26vw, 340px) sizing.
  const tileW = Math.min(340, Math.max(220, vw * (isMobile ? 0.6 : 0.26)));
  // Classic NXE recede: each card is progressively smaller and tucks
  // slightly behind the previous one, so deeper cards are more hidden.
  const scaleAt = (offset: number) =>
    offset === 0 ? 1 : Math.max(0.5, 0.8 - (offset - 1) * 0.13);
  const pad = 14;
  const xAt = (offset: number) => {
    let x = 0;
    for (let j = 0; j < offset; j++) {
      // 0.9 tuck factor overlaps each card under the previous one;
      // pad shrinks with depth so far cards bunch together.
      x += scaleAt(j) * tileW * 0.9 + pad * scaleAt(j + 1);
    }
    return x;
  };
  return (
    <div className="relative h-[clamp(200px,32vh,340px)] w-full" style={{ perspective: 1400 }}>
      {tiles.map((tile, i) => {
        const offset = i - index;
        const active = offset === 0;
        const size = scaleAt(offset);
        const gone = offset < 0;

        return (
          <motion.button
            type="button"
            key={tile.id}
            onClick={() => (active ? onOpen() : onFocus(i))}
            aria-label={tile.title}
            className="absolute left-0 top-0 h-[clamp(200px,32vh,340px)] origin-bottom-left cursor-pointer outline-none"
            style={{ width: tileW }}
            animate={{
              x: gone ? -tileW * 1.6 : xAt(offset),
              y: gone ? 0 : -offset * 24,
              scale: gone ? 0.7 : size,
              opacity: gone ? 0 : Math.max(0.55, 1 - offset * 0.1),
              filter: active ? "brightness(1)" : `brightness(${Math.max(0.45, 0.85 - offset * 0.09)})`,
              zIndex: 40 - Math.abs(offset),
            }}
            transition={spring}
          >
            <TileFace tile={tile} active={active} />
            {/* floor reflection */}
            <div
              className="pointer-events-none absolute inset-x-0 top-full h-[45%] overflow-hidden"
              style={{
                transform: "scaleY(-1)",
                opacity: active ? 0.3 : 0.14,
                maskImage: "linear-gradient(to top, transparent 10%, black 100%)",
                WebkitMaskImage: "linear-gradient(to top, transparent 10%, black 100%)",
              }}
            >
              <div className="h-[240%] w-full">
                <TileFace tile={tile} active={false} />
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
