import { useMemo } from "react";

/** Sweeping NXE green sky, glossy floor, and drifting bokeh bubbles. */
export function Backdrop() {
  const bubbles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        size: 30 + ((i * 37) % 150),
        left: (i * 47) % 100,
        top: (i * 29) % 70,
        duration: 22 + ((i * 13) % 30),
        delay: -((i * 7) % 40),
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="nxe-sky absolute inset-0" />

      {bubbles.map((b) => (
        <span
          key={b.id}
          className="bokeh absolute"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            top: `${b.top}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}

      {/* glossy grey floor */}
      <div className="nxe-floor absolute inset-x-0 bottom-0 h-[38%]">
        <div className="absolute inset-x-0 top-0 h-px bg-white/50" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(80% 120% at 50% -20%, oklch(0.98 0 0 / 0.55), transparent 70%)",
          }}
        />
      </div>

      {/* horizon curve */}
      <div
        className="absolute inset-x-[-20%] bottom-[34%] h-[26vh] rounded-[100%]"
        style={{
          background:
            "radial-gradient(50% 100% at 50% 100%, oklch(0.9 0 0 / 0.35), transparent 70%)",
        }}
      />
    </div>
  );
}
