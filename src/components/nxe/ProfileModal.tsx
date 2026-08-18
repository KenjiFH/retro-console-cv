import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Trophy, Star, Gamepad2, X, User, BarChart3 } from "lucide-react";
import avatarAsset from "@/assets/avatar.jpg.asset.json";
import { categories } from "@/data/portfolio";
import { playNxe } from "@/lib/nxe-sound";

const gamerpic = avatarAsset.url;

const REP = 4.5;

type TabId = "bio" | "achievements" | "stats";

const tabs: { id: TabId; label: string; icon: typeof User }[] = [
  { id: "bio", label: "Bio", icon: User },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "stats", label: "Stats", icon: BarChart3 },
];

const allAchievements = categories
  .flatMap((c) => c.tiles)
  .filter((t) => t.game)
  .flatMap((t) =>
    (t.game?.achievements ?? []).map((a) => ({
      ...a,
      gameTitle: t.title,
      gameId: t.id,
    })),
  );

const unlockedCount = allAchievements.filter((a) => a.unlocked).length;
const totalGamerscore = allAchievements.reduce((sum, a) => sum + a.points, 0);
const earnedGamerscore = allAchievements
  .filter((a) => a.unlocked)
  .reduce((sum, a) => sum + a.points, 0);

function RepStars() {
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={14}
          strokeWidth={1.5}
          className={
            i < Math.round(REP)
              ? "fill-[oklch(0.78_0.16_66)] text-[oklch(0.78_0.16_66)]"
              : "text-white/25"
          }
        />
      ))}
    </div>
  );
}


export function ProfileModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<TabId>("bio");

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
            className="gamercard-panel scrollbar-nxe relative flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-[6px] border border-black/40 shadow-[0_40px_90px_-30px_oklch(0.12_0.02_150/0.9)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-2 top-1.5 z-10 grid size-7 place-items-center rounded-[3px] text-black/60 transition-colors hover:bg-black/15 hover:text-black/90"
            >
              <X size={15} />
            </button>

            {/* Gamertag bar */}
            <div className="gamercard-header shrink-0 px-4 py-2">
              <h2 className="text-[1.05rem] font-semibold tracking-wide text-white drop-shadow-[0_1px_1px_oklch(0.3_0.06_60)]">
                KenjiF3
              </h2>
            </div>

            {/* Gamercard summary */}
            <div className="flex shrink-0 items-start gap-3 border-b border-black/30 bg-black/15 p-3">
              <img
                src={gamerpic}
                alt="Gamerpic"
                loading="lazy"
                width={512}
                height={512}
                className="size-16 shrink-0 rounded-[3px] border border-white/25 object-cover"
              />
              <dl className="min-w-0 flex-1 space-y-0.5 text-[0.85rem] text-white/85">
                <div className="flex items-center justify-between gap-3">
                  <dt>Rep</dt>
                  <dd>
                    <RepStars />
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt>Gamerscore</dt>
                  <dd className="flex items-center gap-1.5 font-semibold text-white">
                    {earnedGamerscore}
                    <span className="grid size-4 place-items-center rounded-full bg-white/25 text-[0.6rem]">
                      G
                    </span>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt>Achievements</dt>
                  <dd className="font-semibold text-white">{unlockedCount}</dd>
                </div>
              </dl>
            </div>

            {/* Blade list tabs */}
            <div className="shrink-0">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id === activeTab) return;
                      playNxe("tab");
                      setActiveTab(tab.id);
                    }}
                    className={`relative flex w-full items-center gap-2.5 border-b border-white/10 px-4 py-2.5 text-left text-[0.95rem] transition-colors ${
                      isActive ? "text-white" : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="profile-tab-active"
                        className="gamercard-row-active absolute inset-0"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2.5 font-semibold">
                      <Icon size={15} />
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>


            {/* Tab content */}
            <div className="scrollbar-nxe min-h-0 flex-1 overflow-y-auto p-6">
              <AnimatePresence mode="wait">
                {activeTab === "bio" && (
                  <motion.div
                    key="bio"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div>
                      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/70">
                        About
                      </p>
                      <p className="text-[1.02rem] font-light leading-relaxed text-white/85">
                        Tech consultant and builder focused on cloud, data, and AI-driven products.
                        I like turning messy problems into clean systems &mdash; and dashboards that
                        feel like a game console. Currently exploring applied ML, mobile, and
                        platform engineering.
                      </p>
                    </div>

                    <div>
                      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
                        Recent Activity
                      </p>
                      <ul className="space-y-2">
                        {categories
                          .flatMap((c) => c.tiles)
                          .filter((t) => t.game)
                          .slice(0, 3)
                          .map((t) => (
                            <li
                              key={t.id}
                              className="flex items-center gap-4 rounded-[6px] border border-white/20 bg-white/10 p-3"
                            >
                              <div className="tile-face grid size-11 shrink-0 place-items-center rounded-[4px]">
                                <Gamepad2 size={20} className="text-white" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="break-words text-[0.95rem] font-semibold text-white">
                                  {t.title}
                                </p>
                                <p className="break-words text-[0.8rem] font-light text-white/65">
                                  {t.subtitle}
                                </p>
                              </div>
                              <span className="shrink-0 text-sm font-semibold text-nxe-green-bright">
                                {t.game?.gamerscore.earned} / {t.game?.gamerscore.total} G
                              </span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {activeTab === "achievements" && (
                  <motion.div
                    key="achievements"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between rounded-[8px] border border-white/15 bg-white/5 p-4">
                      <div>
                        <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-white/60">
                          Unlocked
                        </p>
                        <p className="text-2xl font-light text-white">
                          {unlockedCount}{" "}
                          <span className="text-base text-white/50">/ {allAchievements.length}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-white/60">
                          Gamerscore
                        </p>
                        <p className="text-2xl font-light text-white">
                          {earnedGamerscore}{" "}
                          <span className="text-base text-nxe-green-bright">G</span>
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {allAchievements.map((a) => (
                        <li
                          key={`${a.gameId}-${a.name}`}
                          className={`flex items-center gap-4 rounded-[6px] border p-3 transition-colors ${
                            a.unlocked
                              ? "border-white/20 bg-white/10"
                              : "border-white/10 bg-white/[0.03]"
                          }`}
                        >
                          <div
                            className={`grid size-11 shrink-0 place-items-center rounded-[4px] ${
                              a.unlocked ? "tile-face" : "bg-white/10"
                            }`}
                          >
                            <Trophy
                              size={20}
                              className={a.unlocked ? "text-white" : "text-white/35"}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`break-words text-[0.95rem] font-semibold ${
                                a.unlocked ? "text-white" : "text-white/45"
                              }`}
                            >
                              {a.name}
                            </p>
                            <p className="break-words text-[0.8rem] font-light text-white/65">
                              {a.desc}
                            </p>
                            <p className="break-words text-[0.7rem] font-light text-white/40">
                              {a.gameTitle}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-sm font-semibold ${
                              a.unlocked ? "text-nxe-green-bright" : "text-white/30"
                            }`}
                          >
                            {a.points} G
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {activeTab === "stats" && (
                  <motion.div
                    key="stats"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { icon: Trophy, label: "Achievements", value: String(unlockedCount) },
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

                    <div className="space-y-3">
                      {[
                        { label: "Gamerscore", value: earnedGamerscore, max: totalGamerscore },
                        { label: "Achievements", value: unlockedCount, max: allAchievements.length },
                        { label: "Projects Completed", value: 9, max: 12 },
                      ].map((stat) => (
                        <div key={stat.label} className="rounded-[8px] border border-white/15 bg-white/5 p-4">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-sm font-semibold text-white/90">{stat.label}</span>
                            <span className="text-sm font-light text-white/70">
                              {stat.value} / {stat.max}
                            </span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(100, (stat.value / stat.max) * 100)}%` }}
                              transition={{ duration: 0.6, ease: "easeOut" }}
                              className="h-full rounded-full bg-gradient-to-r from-nxe-green-deep to-nxe-green-bright"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
