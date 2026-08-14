export function HintBar({ mode }: { mode: "dashboard" | "detail" }) {
  return (
    <div className="flex items-center gap-6 text-white/90">
      {mode === "dashboard" ? (
        <Hint color="green" letter="A" label="Select" />
      ) : (
        <Hint color="red" letter="B" label="Back" />
      )}
      <span className="hidden text-sm font-light text-white/60 sm:inline">
        Arrow keys / D-pad to navigate
      </span>
    </div>
  );
}

function Hint({ color, letter, label }: { color: "green" | "red"; letter: string; label: string }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className="grid size-8 place-items-center rounded-full text-sm font-bold text-white shadow-[0_2px_10px_oklch(0.2_0_0/0.5)]"
        style={{
          background:
            color === "green"
              ? "radial-gradient(circle at 35% 25%, oklch(0.9 0.19 130), oklch(0.5 0.15 140))"
              : "radial-gradient(circle at 35% 25%, oklch(0.75 0.21 25), oklch(0.45 0.18 27))",
        }}
      >
        {letter}
      </span>
      <span className="text-shadow-nxe text-lg font-light">{label}</span>
    </span>
  );
}
