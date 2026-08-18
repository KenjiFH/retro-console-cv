import { useEffect, useRef, useState, type ReactNode } from "react";

/** Renders text on a single line, shrinking it just enough to fit its container. */
export function FitText({
  children,
  className = "",
  min = 0.55,
}: {
  children: ReactNode;
  className?: string;
  min?: number;
}) {
  const wrap = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const measure = () => {
      const w = wrap.current;
      const i = inner.current;
      if (!w || !i) return;
      const available = w.clientWidth;
      const needed = i.scrollWidth;
      if (!available || !needed) return;
      setScale(needed > available ? Math.max(min, available / needed) : 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [children, min]);

  return (
    <span ref={wrap} className={`block w-full overflow-hidden text-center ${className}`}>
      <span
        ref={inner}
        className="inline-block whitespace-nowrap origin-center"
        style={{ transform: `scale(${scale})` }}
      >
        {children}
      </span>
    </span>
  );
}
