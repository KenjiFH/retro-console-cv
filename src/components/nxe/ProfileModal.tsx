import { AnimatePresence, motion } from "motion/react";
import { Trophy, Star, Gamepad2, X } from "lucide-react";
import gamerpic from "@/assets/gamerpic.jpg";
import { categories } from "@/data/portfolio";

const REP = 4.5;

const recent = categories
  .flatMap((c) => c.tiles)
  .filter((t) => t.game)
  .slice(0, 3);

function RepStars() {
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={16}
          strokeWidth={1.5}
          className={
            i < Math.round(REP) ? "fill-nxe-green-bright text-nxe-green-bright" : "text-white/35"
          }
        />
      ))}
      <span className="ml-2 text-xs font-light text-white/60">Rep {REP.toFixed(1)}/5</span>
    </div>
  );
}

export function ProfileModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="profile-overlay"
          className="absolute inset-0 z-[55] flex items-center justify-center p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close profile"
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-label="Gamer profile"
            initial={{ scale: 0.75, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="scrollbar-nxe relative max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-[12px] border border-white/25 shadow-[0_40px_90px_-30px_oklch(0.15_0.03_150/0.9)]"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.28 0.03 150 / 0.97), oklch(0.18 0.02 160 / 0.97))",
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-white/25 bg-white/10 text-white/80 transition-colors hover:bg-white/20"
            >
              <X size={16} />
            </button>

            <div
              className="flex items-center gap-5 border-b border-white/15 p-6"
              style={{
                background: "linear-gradient(180deg, oklch(0.85 0.17 130 / 0.35), transparent)",
              }}
            >
              <img
                src={gamerpic}
                alt="Gamerpic"
                loading="lazy"
                width={512}
                height={512}
                className="size-24 shrink-0 rounded-[8px] border border-white/40 object-cover shadow-[0_8px_24px_oklch(0.2_0_0/0.5)]"
              />
              <div className="min-w-0">
                <h2 className="text-shadow-nxe text-2xl font-semibold text-white sm:text-3xl">
                  KenjiF3
                </h2>
                <p className="text-nxe-green-bright">Applied Computing &amp; Data Analytics</p>
                <div className="mt-2">
                  <RepStars />
                </div>
              </div>
              <div className="ml-auto hidden text-right sm:block">
                <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-white/60">
                  Gamerscore
                </p>
                <p className="text-3xl font-light text-white">
                  2027 <span className="text-base text-nxe-green-bright">G</span>
                </p>
              </div>
            </div>

            <div className="space-y-6 p-6">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Trophy, label: "Achievements", value: "48" },
                  { icon: Gamepad2, label: "Projects Played", value: "12" },
                  { icon: Star, label: "Zone", value: "Pro" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-[8px] border border-white/15 bg-white/5 p-3 text-center"
                  >
                    <s.icon size={18} className="mx-auto mb-1.5 text-nxe-green-bright" />
                    <p className="text-lg font-semibold text-white">{s.value}</p>
                    <p className="text-[0.7rem] font-light uppercase tracking-widest text-white/55">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/70">
                  Bio
                </p>
                <p className="text-[1.02rem] font-light leading-relaxed text-white/85">
                  Tech consultant and builder focused on cloud, data, and AI-driven products. I like
                  turning messy problems into clean systems &mdash; and dashboards that feel like a
                  game console. Currently exploring applied ML, mobile, and platform engineering.
                </p>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
                  Recent Achievements
                </p>
                <ul className="space-y-2">
                  {recent.flatMap((t) =>
                    (t.game?.achievements ?? []).slice(0, 2).map((a) => (
                      <li
                        key={`${t.id}-${a.name}`}
                        className="flex items-center gap-4 rounded-[6px] border border-white/20 bg-white/10 p-3"
                      >
                        <div className="tile-face grid size-11 shrink-0 place-items-center rounded-[4px]">
                          <Trophy size={20} className="text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[0.95rem] font-semibold text-white">
                            {a.name}
                          </p>
                          <p className="truncate text-[0.8rem] font-light text-white/65">
                            {t.title}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-semibold text-nxe-green-bright">
                          {a.points} G
                        </span>
                      </li>
                    )),
                  )}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
