import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { Tile } from "@/data/portfolio";
import { TileIcon } from "./TileIcon";
import { useIsMobile } from "@/hooks/use-mobile";


const spring = { type: "spring" as const, stiffness: 420, damping: 36, mass: 0.9 };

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

const scaleFor = (offset: number) => Math.max(0.62, 0.85 - (offset - 1) * 0.1);

function useCardWidth() {
  const [w, setW] = useState(340);
  useEffect(() => {
    const update = () => setW(Math.min(340, Math.max(220, window.innerWidth * 0.26)));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return w;
}

export function TileDeck({ tiles, index, onFocus, onOpen }: Props) {
  const isMobile = useIsMobile();
  const cardW = useCardWidth();
  // constant visible padding between card edges, regardless of scale
  const pad = isMobile ? 48 : 84;
  const xFor = (offset: number) => {
    if (offset <= 0) return 0;
    let x = cardW + pad;
    for (let k = 1; k < offset; k++) x += cardW * scaleFor(k) + pad;
    return x;
  };
  return (
    <div className="relative h-[clamp(200px,32vh,340px)] w-full" style={{ perspective: 1400 }}>
      {tiles.map((tile, i) => {
        const offset = i - index;
        const active = offset === 0;
        const size = active ? 1 : scaleFor(offset);
        const gone = offset < 0;
        const blur = Math.min(0.8 + offset * 0.8, 3);

        return (
          <motion.button
            type="button"
            key={tile.id}
            onClick={() => (active ? onOpen() : onFocus(i))}
            aria-label={tile.title}
            className="absolute left-0 top-0 h-[clamp(200px,32vh,340px)] w-[clamp(220px,26vw,340px)] origin-bottom-left cursor-pointer outline-none"
            animate={{
              x: gone ? -520 : xFor(offset),
              y: gone ? 0 : -offset * 26,
              scale: gone ? 0.7 : size,
              opacity: gone ? 0 : active ? 1 : 0.9,
              filter: active
                ? "brightness(1) blur(0px) drop-shadow(0 24px 28px rgb(0 0 0 / 0.45))"
                : `brightness(${0.72 - offset * 0.04}) blur(${blur}px) drop-shadow(0 34px 38px rgb(0 0 0 / 0.55))`,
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
