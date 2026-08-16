import { AnimatePresence, motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import type { Tile } from "@/data/portfolio";
import { TileIcon } from "./TileIcon";
import { GameDetail } from "./GameDetail";
import { EducationDetail } from "./EducationDetail";
import { SkillsDetail } from "./SkillsDetail";

export function DetailModal({ tile, onClose }: { tile: Tile | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {tile && (
        <motion.div
          key="overlay"
          className="absolute inset-0 z-50 flex items-center justify-center p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close details"
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-label={tile.title}
            initial={{ scale: 0.7, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.75, y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="scrollbar-nxe relative max-h-[80vh] w-full max-w-3xl overflow-y-auto rounded-[12px] border border-white/25 shadow-[0_40px_90px_-30px_oklch(0.15_0.03_150/0.9)]"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.28 0.03 150 / 0.97), oklch(0.18 0.02 160 / 0.97))",
            }}
          >
            {tile.game ? (
              <GameDetail tile={tile} />
            ) : tile.study ? (
              <EducationDetail tile={tile} />
            ) : tile.skills ? (
              <SkillsDetail tile={tile} />
            ) : (
              <>
                <div
                  className="flex items-start gap-5 border-b border-white/15 p-6"
                  style={{
                    background: "linear-gradient(180deg, oklch(0.85 0.17 130 / 0.35), transparent)",
                  }}
                >
                  <div className="tile-face grid size-20 shrink-0 place-items-center rounded-[8px]">
                    <TileIcon name={tile.icon} size={44} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-shadow-nxe text-2xl font-semibold text-white sm:text-3xl">
                      {tile.title}
                    </h2>
                    <p className="text-nxe-green-bright">{tile.subtitle}</p>
                    {tile.meta && <p className="mt-1 text-sm text-white/60">{tile.meta}</p>}
                  </div>
                </div>

                <div className="space-y-5 p-6">
                  <p className="text-[1.02rem] font-light leading-relaxed text-white/85">
                    {tile.blurb}
                  </p>
                  <ul className="space-y-3">
                    {tile.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[0.95rem] font-light text-white/80">
                        <span className="mt-[0.55rem] size-1.5 shrink-0 bg-nxe-green-bright" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  {tile.tags && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {tile.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-light text-white/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {tile.link && (
                    <a
                      href={tile.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="tile-face inline-flex items-center gap-2 rounded-[8px] px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      {tile.link.label}
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
