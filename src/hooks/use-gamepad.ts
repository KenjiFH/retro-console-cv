import { useEffect, useRef } from "react";

export type PadAction = "up" | "down" | "left" | "right" | "a" | "b";

/** Polls the Gamepad API and emits discrete d-pad / stick / A / B actions. */
export function useGamepad(onAction: (action: PadAction) => void) {
  const handler = useRef(onAction);
  handler.current = onAction;

  useEffect(() => {
    if (typeof navigator === "undefined" || !("getGamepads" in navigator)) return;
    let raf = 0;
    const held: Record<string, boolean> = {};

    const edge = (key: PadAction, pressed: boolean) => {
      if (pressed && !held[key]) handler.current(key);
      held[key] = pressed;
    };

    const loop = () => {
      const pads = navigator.getGamepads?.() ?? [];
      for (const pad of pads) {
        if (!pad) continue;
        const [x = 0, y = 0] = pad.axes;
        edge("up", pad.buttons[12]?.pressed || y < -0.5);
        edge("down", pad.buttons[13]?.pressed || y > 0.5);
        edge("left", pad.buttons[14]?.pressed || x < -0.5);
        edge("right", pad.buttons[15]?.pressed || x > 0.5);
        edge("a", !!pad.buttons[0]?.pressed);
        edge("b", !!pad.buttons[1]?.pressed);
        break;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
}
