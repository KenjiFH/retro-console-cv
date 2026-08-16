import { AnimatePresence, motion } from "motion/react";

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
            className="relative flex items-center gap-3 overflow-hidden rounded-full border border-white/25 py-1.5 pl-1.5 pr-6 shadow-[0_18px_40px_-12px_oklch(0.15_0.03_150/0.9)]"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.55 0.01 150 / 0.97), oklch(0.24 0.01 160 / 0.97))",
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
              className="relative grid size-12 shrink-0 place-items-center rounded-full border border-white/40"
              style={{
                background:
                  "radial-gradient(circle at 32% 26%, oklch(0.98 0.02 150), oklch(0.72 0.02 155) 45%, oklch(0.38 0.01 155))",
              }}
            >
              <span
                className="grid size-8 place-items-center rounded-full shadow-[inset_0_1px_2px_oklch(1_0_0/0.6)]"
                style={{
                  background:
                    "radial-gradient(circle at 34% 28%, oklch(0.96 0.2 130), oklch(0.62 0.2 142) 60%, oklch(0.42 0.14 150))",
                }}
              >
                <span className="block h-[1.6rem] w-[0.28rem] rounded-full bg-white/85 [clip-path:polygon(50%_0,100%_100%,0_100%)] rotate-[24deg]" />
                <span className="absolute block h-[1.6rem] w-[0.28rem] rounded-full bg-white/85 [clip-path:polygon(50%_0,100%_100%,0_100%)] -rotate-[24deg]" />
              </span>
            </motion.div>
            <div className="relative">
              <p className="text-shadow-nxe whitespace-nowrap text-[1.05rem] font-semibold leading-tight text-white">
                Achievement unlocked
              </p>
              <p className="whitespace-nowrap text-[1.05rem] font-semibold leading-tight text-white">
                {popup.points}G - {popup.name}
              </p>
            </div>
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
