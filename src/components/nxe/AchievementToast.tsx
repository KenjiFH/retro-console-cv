import { AnimatePresence, motion } from "motion/react";
import { Trophy } from "lucide-react";

export type AchievementPopup = {
  id: string;
  name: string;
  points: number;
};

export type ToastCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const cornerClass: Record<ToastCorner, string> = {
  "top-left": "left-6 top-6 sm:left-10 sm:top-10",
  "top-right": "right-6 top-6 sm:right-10 sm:top-10",
  "bottom-left": "left-6 bottom-24 sm:left-10 sm:bottom-28",
  "bottom-right": "right-6 bottom-24 sm:right-10 sm:bottom-28",
};

export function AchievementToast({
  popup,
  corner = "bottom-right",
}: {
  popup: AchievementPopup | null;
  corner?: ToastCorner;
}) {
  const fromLeft = corner.endsWith("left");

  return (
    <div className={`pointer-events-none absolute z-[60] ${cornerClass[corner]}`}>
      <AnimatePresence>
        {popup && (
          <motion.div
            key={popup.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, x: fromLeft ? -60 : 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: fromLeft ? -40 : 40, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="relative flex w-[min(20rem,80vw)] items-center gap-3 overflow-hidden rounded-[10px] border border-white/25 px-3 py-2.5 shadow-[0_18px_40px_-12px_oklch(0.15_0.03_150/0.9)]"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.32 0.03 150 / 0.97), oklch(0.16 0.02 160 / 0.97))",
            }}
          >
            <motion.span
              className="pointer-events-none absolute inset-0"
              initial={{ x: "-120%" }}
              animate={{ x: "120%" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              style={{
                background:
                  "linear-gradient(100deg, transparent, oklch(1 0 0 / 0.28), transparent)",
              }}
            />
            <motion.div
              initial={{ scale: 0.4, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 18, delay: 0.05 }}
              className="tile-face grid size-11 shrink-0 place-items-center rounded-full"
            >
              <Trophy size={20} className="text-white" />
            </motion.div>
            <div className="relative min-w-0">
              <p className="text-shadow-nxe text-[0.7rem] font-semibold uppercase tracking-widest text-white/70">
                Achievement Unlocked
              </p>
              <p className="truncate text-[0.95rem] font-semibold text-white">
                {popup.points} G &mdash; {popup.name}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
