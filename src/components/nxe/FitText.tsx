import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type GroupApi = {
  report: (id: string, scale: number) => void;
  release: (id: string) => void;
  scale: number;
};

const FitTextGroupContext = createContext<GroupApi | null>(null);

/**
 * Wrap several FitText instances so they all render at the same font scale
 * (the smallest one needed), keeping typography consistent across cards.
 */
export function FitTextGroup({ children }: { children: ReactNode }) {
  const [scales, setScales] = useState<Record<string, number>>({});

  const api = useMemo<GroupApi>(() => {
    const values = Object.values(scales);
    return {
      scale: values.length ? Math.min(...values) : 1,
      report: (id, scale) =>
        setScales((prev) => (prev[id] === scale ? prev : { ...prev, [id]: scale })),
      release: (id) =>
        setScales((prev) => {
          if (!(id in prev)) return prev;
          const next = { ...prev };
          delete next[id];
          return next;
        }),
    };
  }, [scales]);

  return <FitTextGroupContext.Provider value={api}>{children}</FitTextGroupContext.Provider>;
}

let uid = 0;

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
  const group = useContext(FitTextGroupContext);
  const idRef = useRef<string>(`fit-${(uid += 1)}`);

  useEffect(() => {
    const measure = () => {
      const w = wrap.current;
      const i = inner.current;
      if (!w || !i) return;
      const available = w.clientWidth;
      const needed = i.scrollWidth / (scaleRef.current || 1);
      if (!available || !needed) return;
      const next = needed > available ? Math.max(min, available / needed) : 1;
      setScale(next);
      group?.report(idRef.current, next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [children, min]);

  const scaleRef = useRef(scale);
  scaleRef.current = scale;

  const id = idRef.current;
  useEffect(() => () => group?.release(id), [group, id]);

  const applied = group ? Math.min(group.scale, scale) : scale;

  return (
    <span ref={wrap} className={`block w-full overflow-hidden ${className}`}>
      <span
        ref={inner}
        className="inline-block whitespace-nowrap origin-left"
        style={{ transform: `scale(${applied})` }}
      >
        {children}
      </span>
    </span>
  );
}
