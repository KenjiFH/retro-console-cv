import { motion } from "motion/react";

/**
 * Placeholder avatar that stands to the right of the active card,
 * casting a heavy shadow onto the tiles behind it.
 */
export function AvatarWrapper({ x }: { x: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute bottom-0 z-[45] hidden lg:block"
      animate={{ x }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
      style={{ filter: "drop-shadow(var(--drop-shadow))" }}
      aria-hidden
    >
      <div className="flex h-[clamp(220px,34vh,360px)] w-[130px] flex-col items-center justify-end">
        <div
          className="size-16 rounded-full border border-white/40"
          style={{ background: "linear-gradient(160deg, oklch(0.92 0.03 80), oklch(0.7 0.05 60))" }}
        />
        <div
          className="-mt-2 h-[46%] w-20 rounded-t-[26px] rounded-b-[10px] border border-white/25"
          style={{ background: "linear-gradient(180deg, oklch(0.85 0.16 130), oklch(0.45 0.11 145))" }}
        />
        <div
          className="h-[26%] w-16 rounded-b-[8px] border border-white/15"
          style={{ background: "linear-gradient(180deg, oklch(0.4 0.02 250), oklch(0.25 0.02 250))" }}
        />
        <div className="mt-1 h-3 w-24 rounded-[100%] bg-black/35 blur-[6px]" />
      </div>
    </motion.div>
  );
}
