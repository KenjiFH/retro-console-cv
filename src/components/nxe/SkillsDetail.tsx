import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Brain, Lock, ArrowLeft } from "lucide-react";
import type { SkillBadge, Tile } from "@/data/portfolio";
import { playNxe } from "@/lib/nxe-sound";

function iconUrl(slug: string) {
  return slug.startsWith("http") ? slug : `https://cdn.simpleicons.org/${slug}/white`;
}

function BadgeArt({
  skill,
  className = "",
}: {
  skill: SkillBadge;
  className?: string;
}) {
  return (
    <span
      className={`relative grid place-items-center rounded-full border p-[18%] ${
        skill.unlocked
          ? "border-white/35 bg-[radial-gradient(circle_at_30%_25%,oklch(0.95_0.16_130/0.55),oklch(0.35_0.06_155/0.9))] shadow-[inset_0_1px_0_oklch(1_0_0/0.5),0_6px_14px_-6px_oklch(0.15_0.03_150/0.9)]"
          : "border-white/15 bg-black/40"
      } ${className}`}
    >
      <img
        src={iconUrl(skill.iconSlug)}
        alt=""
        loading="lazy"
        className={`size-full object-contain ${
          skill.unlocked ? "drop-shadow-[0_1px_2px_oklch(0.15_0.03_150/0.8)]" : "opacity-30 grayscale"
        }`}
      />
    </span>
  );
}

function Bar({ value, max }: { value: number; max: number }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className="h-3 w-full overflow-hidden rounded-[3px] border border-black/40 bg-black/40">
      <div
        className="h-full rounded-[2px]"
        style={{
          width: `${pct}%`,
          background:
            "linear-gradient(180deg, oklch(0.93 0.19 130), oklch(0.68 0.18 140))",
        }}
      />
    </div>
  );
}

function BadgeTile({
  skill,
  onSelect,
}: {
  skill: SkillBadge;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        playNxe("select");
        onSelect();
      }}
      aria-label={skill.unlocked ? skill.name : `Locked: ${skill.name}`}
      title={skill.name}
      className={`group relative flex flex-col items-center gap-2 rounded-[6px] border p-2 transition-all hover:scale-[1.06] ${
        skill.unlocked
          ? "border-white/25 bg-white/10 hover:border-nxe-green-bright"
          : "border-white/10 bg-white/[0.04]"
      }`}
    >
      <span className="relative grid w-full place-items-center">
        <BadgeArt skill={skill} className="size-full max-w-[4.5rem] aspect-square" />
        {!skill.unlocked && (
          <Lock size={16} className="absolute text-white/70 drop-shadow" />
        )}
      </span>
      <span
        className={`line-clamp-2 text-center text-[0.66rem] leading-tight ${
          skill.unlocked ? "text-white/85" : "text-white/45"
        }`}
      >
        {skill.name}
      </span>
    </button>
  );
}

export function SkillsDetail({ tile }: { tile: Tile }) {
  const skills = tile.skills!;
  const [selected, setSelected] = useState<SkillBadge | null>(null);

  const unlocked = skills.filter((s) => s.unlocked);
  const earned = unlocked.reduce((n, s) => n + s.points, 0);
  const total = skills.reduce((n, s) => n + s.points, 0);
  const groups = [...new Set(skills.map((s) => s.group))];

  return (
    <div>
      {/* Gamercard-style header */}
      <div
        className="flex items-start gap-4 border-b border-white/15 p-6"
        style={{ background: "linear-gradient(180deg, oklch(0.85 0.17 130 / 0.35), transparent)" }}
      >
        <div className="tile-face grid size-16 shrink-0 place-items-center rounded-[6px]">
          <Brain size={34} className="text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-shadow-nxe text-2xl font-semibold text-white">{tile.title}</h2>
          <p className="mb-3 text-nxe-green-bright">{tile.subtitle}</p>
          <dl className="space-y-1.5 text-[0.85rem] text-white/80">
            <div className="flex items-center gap-3">
              <dt className="w-28 shrink-0">Gamerscore</dt>
              <dd className="flex flex-1 items-center gap-3">
                <Bar value={earned} max={total} />
                <span className="w-24 shrink-0 text-right font-semibold text-white">
                  {earned}/{total}
                </span>
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <dt className="w-28 shrink-0">Achievements</dt>
              <dd className="flex flex-1 items-center gap-3">
                <Bar value={unlocked.length} max={skills.length} />
                <span className="w-24 shrink-0 text-right font-semibold text-white">
                  {unlocked.length}/{skills.length}
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.18 }}
            >
              <button
                type="button"
                onClick={() => {
                  playNxe("back");
                  setSelected(null);
                }}
                className="mb-5 flex items-center gap-2 text-sm font-light text-white/70 transition-colors hover:text-white"
              >
                <ArrowLeft size={15} /> All skills
              </button>
              <div className="flex flex-col items-center gap-5 rounded-[8px] border border-white/20 bg-white/[0.06] p-6 text-center sm:flex-row sm:text-left">
                <img
                  src={badgeArt}
                  alt=""
                  loading="lazy"
                  width={512}
                  height={512}
                  className={`size-28 shrink-0 object-contain ${
                    selected.unlocked ? "" : "opacity-30 grayscale"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-white/55">{selected.group}</p>
                  <h3 className="text-xl font-semibold text-white">{selected.name}</h3>
                  <p className="mt-2 text-[0.98rem] font-light leading-relaxed text-white/80">
                    {selected.desc}
                  </p>
                  <p className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-white sm:justify-start">
                    {selected.points}
                    <span className="grid size-4 place-items-center rounded-full bg-white/25 text-[0.6rem]">
                      G
                    </span>
                    <span
                      className={`ml-2 font-light ${
                        selected.unlocked ? "text-nxe-green-bright" : "text-white/50"
                      }`}
                    >
                      {selected.unlocked ? "Unlocked" : "Locked"}
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 18 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              {groups.map((g) => (
                <div key={g}>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
                    {g}
                  </p>
                  <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
                    {skills
                      .filter((s) => s.group === g)
                      .map((s) => (
                        <BadgeTile key={s.id} skill={s} onSelect={() => setSelected(s)} />
                      ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
