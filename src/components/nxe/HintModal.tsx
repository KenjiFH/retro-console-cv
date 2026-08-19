import { AnimatePresence, motion } from "motion/react";
import { X, HelpCircle } from "lucide-react";

const hints = [
  { key: "↑ / ↓", action: "Switch category" },
  { key: "← / →", action: "Switch tile" },
  { key: "A / Enter", action: "Select tile" },
  { key: "B / Esc", action: "Go back" },
];

export function HintModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="hint-overlay"
          className="absolute inset-0 z-[55] flex items-center justify-center p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close hints"
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-label="Gameplay hints"
            initial={{ scale: 0.75, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="gamercard-panel scrollbar-nxe relative flex max-h-[82vh] w-full max-w-md flex-col overflow-hidden rounded-[6px] border border-black/40 shadow-[0_40px_90px_-30px_oklch(0.12_0.02_150/0.9)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-2 top-1.5 z-10 grid size-7 place-items-center rounded-[3px] text-black/60 transition-colors hover:bg-black/15 hover:text-black/90"
            >
              <X size={15} />
            </button>

            {/* Header */}
            <div className="gamercard-header shrink-0 px-4 py-2">
              <h2 className="flex items-center gap-2 text-[1.05rem] font-semibold tracking-wide text-white drop-shadow-[0_1px_1px_oklch(0.3_0.06_60)]">
                <HelpCircle size={16} />
                How to Navigate
              </h2>
            </div>

            {/* Hints list */}
            <div className="scrollbar-nxe min-h-0 flex-1 overflow-y-auto p-5">
              <ul className="space-y-3">
                {hints.map((h) => (
                  <li
                    key={h.action}
                    className="flex items-center gap-4 rounded-[6px] border border-white/10 bg-white/5 p-3"
                  >
                    <span className="grid min-w-[4.5rem] place-items-center rounded-[4px] bg-white/10 px-2 py-1.5 text-center text-sm font-semibold text-white">
                      {h.key}
                    </span>
                    <span className="text-[0.95rem] font-light text-white/85">
                      {h.action}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-center text-[0.85rem] font-light text-white/50">
                Use a keyboard, D-pad, or left stick to move around the dashboard.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
