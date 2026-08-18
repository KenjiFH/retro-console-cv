import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { playNxe } from "@/lib/nxe-sound";

/**
 * Console-style boot splash: an expanding ring of light over a white-green
 * field, then a wipe into the dashboard. Original artwork, no console marks.
 */
export function BootSplash() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 3200);
    const skip = () => setDone(true);
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  useEffect(() => {
    if (done) playNxe("boot");
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, hsl(var(--nxe-glow, 100 60% 96%)) 0%, #eaf6ea 42%, #cfe3cf 100%)",
          }}
          exit={{ opacity: 0, scale: 1.08, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* expanding halo rings */}
          {[0, 0.35, 0.7].map((delay, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-emerald-500/40"
              style={{ width: 220, height: 220 }}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 2.4], opacity: [0, 0.55, 0] }}
              transition={{ duration: 2.4, delay, ease: "easeOut", repeat: Infinity }}
            />
          ))}

          {/* core orb */}
          <motion.div
            className="relative flex h-40 w-40 items-center justify-center rounded-full"
            style={{
              background:
                "radial-gradient(circle at 38% 32%, #ffffff 0%, #b9f0c2 38%, #4aa84f 68%, #1f6b2c 100%)",
              boxShadow:
                "0 0 60px 18px rgba(90,200,110,0.45), inset 0 -12px 30px rgba(0,0,0,0.25)",
            }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="h-[52%] w-[52%] rounded-full border-[6px] border-white/85"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.6, ease: "linear", repeat: Infinity }}
              style={{ borderTopColor: "transparent" }}
            />
          </motion.div>

          <motion.p
            className="absolute bottom-24 text-sm uppercase tracking-[0.4em] text-emerald-900/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.4, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          >
            Starting up
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
