import { HelpCircle } from "lucide-react";

export function HintBar({
  mode,
  onHelp,
  onSelect,
  onBack,
}: {
  mode: "dashboard" | "detail";
  onHelp?: () => void;
  onSelect?: () => void;
  onBack?: () => void;
}) {
  return (
    <div className="flex w-full items-center justify-between text-white">
      <div className="flex items-center gap-6">
        {mode === "dashboard" ? (
          <Hint
            color="green"
            letter="A"
            label="Select"
            onClick={onSelect}
            ariaLabel="Select (Enter)"
          />
        ) : (
          <Hint
            color="red"
            letter="B"
            label="Back"
            onClick={onBack}
            ariaLabel="Back (Escape)"
          />
        )}
        <span className="hidden text-sm font-light text-white/60 sm:inline">
        </span>
      </div>

      {mode === "dashboard" && onHelp && (
        <button
          type="button"
          onClick={onHelp}
          aria-label="Open navigation hints"
          className="flex items-center gap-2 rounded-full border border-nxe-green-bright/60 bg-nxe-green-deep/90 px-3 py-1.5 text-sm font-bold text-white shadow-[0_0_18px_oklch(0.74_0.2_132/0.55)] transition-all hover:bg-nxe-green-deep hover:shadow-[0_0_28px_oklch(0.74_0.2_132/0.75)]"
        >
          <HelpCircle size={14} className="text-nxe-green-bright" />
          Help
        </button>
      )}
    </div>
  );
}

function Hint({
  color,
  letter,
  label,
  onClick,
  ariaLabel,
}: {
  color: "green" | "red";
  letter: string;
  label: string;
  onClick: (() => void) | undefined;
  ariaLabel: string | undefined;
}) {
  const content = (
    <span className="flex items-center gap-3">
      <span
        className="grid size-8 place-items-center rounded-full text-sm font-bold text-white shadow-[0_0_14px_oklch(0.2_0_0/0.7),0_2px_0_0_oklch(1_0_0/0.35)_inset] ring-2 ring-white/30"
        style={{
          background:
            color === "green"
              ? "radial-gradient(circle at 35% 25%, oklch(0.92 0.18 130), oklch(0.55 0.16 140))"
              : "radial-gradient(circle at 35% 25%, oklch(0.78 0.2 25), oklch(0.5 0.18 27))",
        }}
      >
        {letter}
      </span>
      <span className="text-shadow-nxe text-lg font-semibold tracking-wide text-white drop-shadow-[0_1px_2px_oklch(0.2_0_0/0.8)]">
        {label}
      </span>
    </span>
  );

  if (!onClick) return content;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="group rounded-lg p-1 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
    >
      {content}
    </button>
  );
}
