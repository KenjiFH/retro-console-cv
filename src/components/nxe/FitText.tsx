import {
  createContext,
  useCallback,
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
};

const GroupApiContext = createContext<GroupApi | null>(null);
const GroupScaleContext = createContext<number>(1);

/**
 * Wrap several FitText instances so they all render at the same font scale
 * (the smallest one needed), keeping typography consistent across cards.
 */
export function FitTextGroup({ children }: { children: ReactNode }) {
  const [scales, setScales] = useState<Record<string, number>>({});

  const report = useCallback((id: string, scale: number) => {
    setScales((prev) => (prev[id] === scale ? prev : { ...prev, [id]: scale }));
  }, []);

  const release = useCallback((id: string) => {
    setScales((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const api = useMemo(() => ({ report, release }), [report, release]);
  const values = Object.values(scales);
  const scale = values.length ? Math.min(...values) : 1;

  return (
    <GroupApiContext.Provider value={api}>
      <GroupScaleContext.Provider value={scale}>{children}</GroupScaleContext.Provider>
    </GroupApiContext.Provider>
  );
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
  const api = useContext(GroupApiContext);
  const groupScale = useContext(GroupScaleContext);
  const idRef = useRef<string>("");
  if (!idRef.current) idRef.current = `fit-${(uid += 1)}`;

  useEffect(() => {
    const id = idRef.current;
    const measure = () => {
      const w = wrap.current;
      const i = inner.current;
      if (!w || !i) return;
      const available = w.clientWidth;
      const needed = i.scrollWidth;
      if (!available || !needed) return;
      const next = needed > available ? Math.max(min, available / needed) : 1;
      setScale(next);
      api?.report(id, next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [children, min, api]);

  useEffect(() => {
    const id = idRef.current;
    return () => api?.release(id);
  }, [api]);

  const applied = api ? Math.min(groupScale, scale) : scale;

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
