import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories } from "@/data/portfolio";
import { playNxe } from "@/lib/nxe-sound";
import { useGamepad, type PadAction } from "@/hooks/use-gamepad";
import { useIsMobile } from "@/hooks/use-mobile";
import { Backdrop } from "./Backdrop";
import { CategoryMenu } from "./CategoryMenu";
import { TileDeck } from "./TileDeck";
import { DetailModal } from "./DetailModal";
import { HintBar } from "./HintBar";
import { GamerCard } from "./GamerCard";
import { ProfileModal } from "./ProfileModal";
import { AchievementToast, type AchievementPopup, type ToastCorner } from "./AchievementToast";

export function Dashboard() {
  const [catIndex, setCatIndex] = useState(0);
  const [tileIndex, setTileIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [booted, setBooted] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const isMobile = useIsMobile();

  const category = categories[catIndex]!;
  const tiles = category.tiles;
  const activeTile = tiles[Math.min(tileIndex, tiles.length - 1)]!;

  useEffect(() => {
    const t = setTimeout(() => setBooted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // --- Achievement popups: fire the instant a tile is viewed for the first time.
  const toastCorner: ToastCorner = "bottom-right";
  const viewed = useRef<Set<string>>(new Set());
  const [popup, setPopup] = useState<AchievementPopup | null>(null);
  const popupTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (popupTimer.current) clearTimeout(popupTimer.current);
  }, []);

  const openTile = useCallback(() => {
    playNxe("select");
    setOpen(true);
    const tile = tiles[Math.min(tileIndex, tiles.length - 1)]!;
    if (viewed.current.has(tile.id)) return;
    viewed.current.add(tile.id);
    playNxe("achievement");
    setPopup({
      id: `${tile.id}-${Date.now()}`,
      name: `Viewed "${tile.title}"`,
      points: tile.game ? 20 : 10,
    });
    if (popupTimer.current) clearTimeout(popupTimer.current);
    popupTimer.current = setTimeout(() => setPopup(null), 4500);
  }, [tileIndex, tiles]);


  const act = useCallback(
    (action: PadAction) => {
      if (open) {
        if (action === "b") {
          playNxe("back");
          setOpen(false);
        }
        return;
      }
      switch (action) {
        case "down":
          setCatIndex((i) => {
            if (i >= categories.length - 1) return i;
            playNxe("tick");
            setTileIndex(0);
            return i + 1;
          });
          break;
        case "up":
          setCatIndex((i) => {
            if (i <= 0) return i;
            playNxe("tick");
            setTileIndex(0);
            return i - 1;
          });
          break;
        case "right":
          setTileIndex((i) => {
            if (i >= tiles.length - 1) return i;
            playNxe("snap");
            return i + 1;
          });
          break;
        case "left":
          setTileIndex((i) => {
            if (i <= 0) return i;
            playNxe("snap");
            return i - 1;
          });
          break;
        case "a":
          openTile();
          break;
        case "b":
          break;
      }
    },
    [open, tiles.length, openTile],
  );

  useGamepad(act);

  useEffect(() => {
    const keys: Record<string, PadAction> = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
      Enter: "a",
      " ": "a",
      Escape: "b",
      Backspace: "b",
    };
    const onKey = (e: KeyboardEvent) => {
      const action = keys[e.key];
      if (!action) return;
      e.preventDefault();
      act(action);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [act]);

  // Boot swoosh on first user gesture (browsers block autoplay audio).
  useEffect(() => {
    const boot = () => playNxe("boot");
    window.addEventListener("pointerdown", boot, { once: true });
    window.addEventListener("keydown", boot, { once: true });
    return () => {
      window.removeEventListener("pointerdown", boot);
      window.removeEventListener("keydown", boot);
    };
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: booted ? 1 : 0 }}
      transition={{ duration: 0.9 }}
      className="relative h-screen w-screen overflow-hidden bg-black"
    >
      <Backdrop />

      <header className="absolute inset-x-0 top-0 z-40 flex items-start justify-between p-6 sm:p-10">
        <div className="pt-2">
          <CategoryMenu
            categories={categories}
            activeIndex={catIndex}
            onSelect={(i) => {
              if (i === catIndex) return;
              playNxe("tick");
              setCatIndex(i);
              setTileIndex(0);
            }}
          />
        </div>
        <GamerCard
          onClick={() => {
            playNxe("select");
            setProfileOpen(true);
          }}
        />
      </header>

      <section className="absolute inset-x-0 bottom-[16%] z-30 px-6 sm:px-10">
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -500, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              <TileDeck
                tiles={tiles}
                index={tileIndex}
                onFocus={(i) => {
                  playNxe("snap");
                  setTileIndex(i);
                }}
                onOpen={openTile}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-40 mt-10 max-w-md">
          <p className="text-shadow-nxe text-sm font-light text-white/70">
            {activeTile.meta}
          </p>
          <p className="text-shadow-nxe text-sm font-light text-white/50">
            {tileIndex + 1} of {tiles.length}
          </p>
        </div>
      </section>

      <footer className="absolute inset-x-0 bottom-0 z-40 flex items-center justify-between p-6 sm:p-10">
        <HintBar mode={open ? "detail" : "dashboard"} />
        <div className="grid size-12 place-items-center rounded-full bg-white/85 text-[0.7rem] font-bold tracking-tight text-nxe-green-deep shadow-[0_6px_20px_oklch(0.2_0_0/0.4)]">
          XBOX
        </div>
      </footer>

      <ProfileModal
        open={profileOpen}
        onClose={() => {
          playNxe("back");
          setProfileOpen(false);
        }}
      />

      <DetailModal tile={open ? activeTile : null} onClose={() => setOpen(false)} />

      <AchievementToast popup={popup} corner={toastCorner} />
    </motion.main>
  );
}
