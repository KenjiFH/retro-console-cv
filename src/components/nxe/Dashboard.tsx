import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories } from "@/data/portfolio";
import { playNxe } from "@/lib/nxe-sound";
import { useGamepad, type PadAction } from "@/hooks/use-gamepad";
import { Backdrop } from "./Backdrop";
import { CategoryMenu } from "./CategoryMenu";
import { TileDeck } from "./TileDeck";
import { DetailModal } from "./DetailModal";
import { HintBar } from "./HintBar";
import { GamerCard } from "./GamerCard";
import { ProfileModal } from "./ProfileModal";
import { HintModal } from "./HintModal";
import { AchievementToast, type AchievementPopup, type ToastCorner } from "./AchievementToast";

export function Dashboard() {
  const [catIndex, setCatIndex] = useState(0);
  const [tileIndex, setTileIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [booted, setBooted] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);

  const category = categories[catIndex]!;
  const tiles = category.tiles;
  const activeTile = tiles[Math.min(tileIndex, tiles.length - 1)]!;

  useEffect(() => {
    setHintOpen(true);
    const t = setTimeout(() => setBooted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // --- Achievement popups: fire the instant a tile is viewed for the first time.
  const toastCorner: ToastCorner = "bottom-right";
  const viewed = useRef<Set<string>>(new Set());
  const [popup, setPopup] = useState<AchievementPopup | null>(null);
  const popupTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (popupTimer.current) clearTimeout(popupTimer.current);
    },
    [],
  );

  const fireProfileAchievement = useCallback(() => {
    if (viewed.current.has("profile")) return;
    viewed.current.add("profile");
    playNxe("achievement");
    setPopup({
      id: `profile-${Date.now()}`,
      name: 'Unlocked "Gamer Profile"',
      points: 15,
    });
    if (popupTimer.current) clearTimeout(popupTimer.current);
    popupTimer.current = setTimeout(() => setPopup(null), 4500);
  }, []);

  const openProfile = useCallback(() => {
    playNxe("select");
    setProfileOpen(true);
    fireProfileAchievement();
  }, [fireProfileAchievement]);

  const openTile = useCallback(() => {
    const tile = tiles[Math.min(tileIndex, tiles.length - 1)]!;
    // The first "About Me" card opens the gamer profile modal.
    if (tile.id === "overview") {
      openProfile();
      return;
    }
    playNxe("select");
    setOpen(true);
    // Only the Education card fires an unlock, and only the first time.
    if (tile.id !== "education" || viewed.current.has(tile.id)) return;
    viewed.current.add(tile.id);
    playNxe("achievement");
    setPopup({
      id: `${tile.id}-${Date.now()}`,
      name: 'Unlocked "Class Is In Session"',
      points: 20,
    });
    if (popupTimer.current) clearTimeout(popupTimer.current);
    popupTimer.current = setTimeout(() => setPopup(null), 4500);
  }, [tileIndex, tiles, openProfile]);

  const act = useCallback(
    (action: PadAction) => {
      if (open || profileOpen || hintOpen) {
        if (action === "b") {
          playNxe("back");
          if (hintOpen) setHintOpen(false);
          else if (profileOpen) setProfileOpen(false);
          else setOpen(false);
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
    [open, profileOpen, hintOpen, tiles.length, openTile],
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
      if (e.key === "?" || e.key === "h" || e.key === "H") {
        e.preventDefault();
        if (!hintOpen) {
          playNxe("select");
          setHintOpen(true);
        }
        return;
      }
      const action = keys[e.key];
      if (!action) return;
      e.preventDefault();
      act(action);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [act, hintOpen]);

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
        <GamerCard onClick={openProfile} />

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

      </section>

      <footer className="absolute inset-x-0 bottom-0 z-[60] flex items-center p-6 sm:p-10">
        <HintBar
          mode={open || profileOpen || hintOpen ? "detail" : "dashboard"}
          onHelp={() => {
            playNxe("select");
            setHintOpen(true);
          }}
          onSelect={() => {
            if (open || profileOpen || hintOpen) return;
            openTile();
          }}
          onBack={() => {
            if (!(open || profileOpen || hintOpen)) return;
            playNxe("back");
            if (hintOpen) setHintOpen(false);
            else if (profileOpen) setProfileOpen(false);
            else setOpen(false);
          }}
        />
      </footer>

      <ProfileModal
        open={profileOpen}
        onClose={() => {
          playNxe("back");
          setProfileOpen(false);
        }}
      />

      <DetailModal tile={open ? activeTile : null} onClose={() => setOpen(false)} />

      <HintModal
        open={hintOpen}
        onClose={() => {
          playNxe("back");
          setHintOpen(false);
        }}
      />

      <AchievementToast popup={popup} corner={toastCorner} />
    </motion.main>
  );
}
