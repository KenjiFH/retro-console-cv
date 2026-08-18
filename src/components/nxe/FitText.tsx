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
  report: (name: string, id: string, scale: number) => void;
  release: (name: string, id: string) => void;
};

const GroupApiContext = createContext<GroupApi | null>(null);
const GroupScaleContext = createContext<Record<string, number>>({});

/**
 * Wrap several FitText instances so they all render at the same font scale
 * (the smallest one needed), keeping typography consistent across cards.
 */
export function FitTextGroup({ children }: { children: ReactNode }) {
  const [scales, setScales] = useState<Record<string, number>>({});

  const report = useCallback((name: string, id: string, scale: number) => {
    const key = `${name}::${id}`;
    setScales((prev) => (prev[key] === scale ? prev : { ...prev, [key]: scale }));
  }, []);

  const release = useCallback((name: string, id: string) => {
    const key = `${name}::${id}`;
    setScales((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const api = useMemo(() => ({ report, release }), [report, release]);
  const scale = useMemo(() => {
    const byName: Record<string, number> = {};
    for (const [key, value] of Object.entries(scales)) {
      const name = key.split("::")[0]!;
      byName[name] = Math.min(byName[name] ?? 1, value);
    }
    return byName;
  }, [scales]);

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
  group = "default",
}: {
  children: ReactNode;
  className?: string;
  min?: number;
  group?: string;
}) {
  const wrap = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [scale, setScale] = useState(1);
  const api = useContext(GroupApiContext);
  const groupScales = useContext(GroupScaleContext);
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
      api?.report(group, id, next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [children, min, api, group]);

  useEffect(() => {
    const id = idRef.current;
    return () => api?.release(group, id);
  }, [api, group]);

  const applied = api ? Math.min(groupScales[group] ?? 1, scale) : scale;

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
