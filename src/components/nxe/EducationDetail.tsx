import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GraduationCap, BookOpen, Sparkles } from "lucide-react";
import type { Tile } from "@/data/portfolio";
import { playNxe } from "@/lib/nxe-sound";

type TabId = "overview" | "coursework" | "focus";

const tabs: { id: TabId; label: string; icon: typeof GraduationCap }[] = [
  { id: "overview", label: "Overview", icon: GraduationCap },
  { id: "coursework", label: "Coursework", icon: BookOpen },
  { id: "focus", label: "Focus Areas", icon: Sparkles },
];

export function EducationDetail({ tile }: { tile: Tile }) {
  const [tab, setTab] = useState<TabId>("overview");
  const study = tile.study!;

  return (
    <div>
      <div
        className="flex items-start gap-5 border-b border-white/15 p-6"
        style={{ background: "linear-gradient(180deg, oklch(0.85 0.17 130 / 0.35), transparent)" }}
      >
        <div className="tile-face grid size-20 shrink-0 place-items-center rounded-[8px]">
          <GraduationCap size={44} className="text-white" />
        </div>
        <div className="min-w-0">
          <h2 className="text-shadow-nxe text-2xl font-semibold text-white sm:text-3xl">
            {study.degree}
          </h2>
          <p className="text-nxe-green-bright">{study.school}</p>
          <p className="mt-1 text-sm text-white/60">
            {study.minor} · GPA {study.gpa} · {study.graduation}
          </p>
        </div>
      </div>

      {/* NXE blade tabs */}
      <div className="flex gap-1 border-b border-white/15 bg-black/25 px-4 pt-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                if (active) return;
                playNxe("tab");
                setTab(t.id);
              }}
              className={`relative flex items-center gap-2 rounded-t-[6px] px-4 py-2 text-sm font-light transition-colors ${
                active ? "text-white" : "text-white/60 hover:text-white/85"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="edu-tab-active"
                  className="absolute inset-0 rounded-t-[6px]"
                  style={{
                    background:
                      "linear-gradient(180deg, oklch(0.9 0.18 130 / 0.85), oklch(0.62 0.17 140 / 0.75))",
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <Icon size={14} className="relative" />
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="min-h-[16rem] p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.18 }}
          >
            {tab === "overview" && (
              <div className="space-y-5">
                <p className="text-[1.02rem] font-light leading-relaxed text-white/85">
                  {tile.blurb}
                </p>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["Degree", study.degree],
                    ["Minor", study.minor],
                    ["School", study.school],
                    ["GPA", study.gpa],
                    ["Graduation", study.graduation],
                    ["Coursework", `${study.courses.length} core CSS courses`],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-[6px] border border-white/15 bg-white/[0.06] px-4 py-3"
                    >
                      <dt className="text-xs uppercase tracking-widest text-white/55">{k}</dt>
                      <dd className="text-[0.95rem] font-light text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {tab === "coursework" && (
              <ul className="space-y-3">
                {study.courses.map((c) => (
                  <li
                    key={c.code}
                    className="rounded-[6px] border border-white/15 bg-white/[0.06] p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-[4px] bg-nxe-green-bright/25 px-2 py-0.5 text-xs font-semibold tracking-wide text-white">
                        {c.code}
                      </span>
                      <span className="text-[0.98rem] text-white">{c.title}</span>
                      {c.lang && (
                        <span className="rounded-full border border-white/20 px-2 py-0.5 text-[0.7rem] font-light text-white/75">
                          {c.lang}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm font-light leading-relaxed text-white/75">
                      {c.summary}
                    </p>
                  </li>
                ))}
              </ul>
            )}

            {tab === "focus" && (
              <div className="space-y-4">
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
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
