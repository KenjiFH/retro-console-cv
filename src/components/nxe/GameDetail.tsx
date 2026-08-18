import { useState } from "react";
import { Star, Trophy, Users, CalendarDays, ExternalLink, Play, Images } from "lucide-react";
import type { Tile } from "@/data/portfolio";
import { FitText, FitTextGroup } from "./FitText";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={14}
          strokeWidth={1.5}
          className={
            i < Math.round(rating) ? "fill-nxe-green-bright text-nxe-green-bright" : "text-white/35"
          }
        />
      ))}
      <span className="ml-1.5 text-xs font-light text-white/60">{rating.toFixed(1)}</span>
    </div>
  );
}

export function GameDetail({ tile }: { tile: Tile }) {
  const game = tile.game!;
  const [mediaIndex, setMediaIndex] = useState(0);
  const pct = Math.round((game.gamerscore.earned / game.gamerscore.total) * 100);

  return (
    <div>
      <div className="relative h-44 overflow-hidden sm:h-56">
        <img
          src={game.cover}
          alt={`${tile.title} key art`}
          loading="lazy"
          width={1280}
          height={720}
          className="size-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.2 0.02 160 / 0.15), oklch(0.18 0.02 160 / 0.96))",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
          <div className="min-w-0">
            <h2 className="text-shadow-nxe truncate text-2xl font-semibold text-white sm:text-3xl">
              {tile.title}
            </h2>
            <p className="truncate text-nxe-green-bright">{tile.subtitle}</p>
          </div>
          <Stars rating={game.rating} />
        </div>
      </div>

      <FitTextGroup>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-white/15 px-6 py-4 text-center text-[0.8rem] font-light tracking-normal text-white/70">
          <span className="flex items-center justify-center gap-2">
            <Trophy size={14} className="shrink-0 text-nxe-green-bright" />
            <FitText group="meta">{game.publisher}</FitText>
          </span>
          <span className="flex items-center justify-center gap-2">
            <CalendarDays size={14} className="shrink-0 text-nxe-green-bright" />
            <FitText group="meta">{game.released}</FitText>
          </span>
          <span className="flex items-center justify-center gap-2">
            <Users size={14} className="shrink-0 text-nxe-green-bright" />
            <FitText group="meta">{game.players}</FitText>
          </span>
        </div>
      </FitTextGroup>

      <div className="space-y-6 p-6">
        <div>
          <div className="mb-2 flex items-end justify-between">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/70">
              Gamerscore
            </p>
            <p className="text-sm text-white/70">
              <span className="text-lg font-semibold text-white">{game.gamerscore.earned}</span> /{" "}
              {game.gamerscore.total} G
            </p>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-nxe-green-bright shadow-[0_0_14px_oklch(0.85_0.17_130/0.8)]"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/70">
            Summary
          </p>
          <p className="text-[1.02rem] font-light leading-relaxed text-white/85">{tile.blurb}</p>
        </div>

        {game.trailer && (
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-white/70">
              <Play size={14} className="text-nxe-green-bright" />
              Trailer
            </p>
            <div className="overflow-hidden rounded-[8px] border border-white/20 bg-black/50">
              <video
                src={game.trailer.src}
                poster={game.trailer.poster}
                controls
                playsInline
                preload="none"
                className="max-h-[60vh] w-full bg-black object-contain"
              />
              <p className="border-t border-white/10 px-4 py-2 text-xs font-light text-white/65">
                {game.trailer.label}
              </p>
            </div>
          </div>
        )}

        {game.media && game.media.length > 0 && (
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-white/70">
              <Images size={14} className="text-nxe-green-bright" />
              Media
            </p>
            <div className="overflow-hidden rounded-[8px] border border-white/20 bg-black/40">
              <img
                src={game.media[mediaIndex]!.src}
                alt={game.media[mediaIndex]!.caption}
                loading="lazy"
                className="max-h-[55vh] w-full bg-black/60 object-contain"
              />
              <p className="border-t border-white/10 px-4 py-2 text-xs font-light text-white/65">
                {game.media[mediaIndex]!.caption} · {mediaIndex + 1} / {game.media.length}
              </p>
            </div>
            <div className="scrollbar-nxe mt-3 flex gap-2 overflow-x-auto pb-1">
              {game.media.map((m, i) => (
                <button
                  key={m.src}
                  type="button"
                  onClick={() => setMediaIndex(i)}
                  aria-label={m.caption}
                  className={`h-14 w-24 shrink-0 overflow-hidden rounded-[4px] border transition-all ${
                    i === mediaIndex
                      ? "border-nxe-green-bright shadow-[0_0_14px_oklch(0.85_0.17_130/0.6)]"
                      : "border-white/15 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={m.src} alt="" loading="lazy" className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
            Achievements
          </p>
          <ul className="space-y-2">
            {game.achievements.map((a) => (
              <li
                key={a.name}
                className={`flex items-center gap-4 rounded-[6px] border p-3 transition-colors ${
                  a.unlocked
                    ? "border-white/20 bg-white/10 hover:bg-white/15"
                    : "border-white/10 bg-white/5 opacity-60 hover:opacity-80"
                }`}
              >
                <div
                  className={`grid size-11 shrink-0 place-items-center rounded-[4px] ${
                    a.unlocked ? "tile-face" : "border border-white/15 bg-white/5"
                  }`}
                >
                  <Trophy size={20} className={a.unlocked ? "text-white" : "text-white/40"} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.95rem] font-semibold text-white">{a.name}</p>
                  <p className="truncate text-[0.8rem] font-light text-white/65">{a.desc}</p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-nxe-green-bright">
                  {a.points} G
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/70">
            Highlights
          </p>
          <ul className="space-y-3">
            {tile.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-[0.95rem] font-light text-white/80">
                <span className="mt-[0.55rem] size-1.5 shrink-0 bg-nxe-green-bright" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {tile.tags && (
          <div className="flex flex-wrap gap-2">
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
    </div>
  );
}
