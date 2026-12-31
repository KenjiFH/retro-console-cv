import { motion } from "motion/react";
import type { Category } from "@/data/portfolio";

type Props = {
  categories: Category[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function CategoryMenu({ categories, activeIndex, onSelect }: Props) {
  return (
    <nav aria-label="Dashboard categories" className="relative select-none">
      <motion.ul
        className="flex flex-col items-start"
        animate={{ y: -activeIndex * 52 }}
        transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
      >
        {categories.map((cat, i) => {
          const active = i === activeIndex;
          const distance = Math.abs(i - activeIndex);
          return (
            <li key={cat.id} className="h-[52px] leading-none">
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={active ? "true" : undefined}
                className="flex items-center gap-2 whitespace-nowrap outline-none"
              >
                <motion.span
                  animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.4 }}
                  transition={{ duration: 0.18 }}
                  className="inline-block size-2 bg-white shadow-[0_0_10px_oklch(1_0_0/0.8)]"
                />
                <motion.span
                  animate={{
                    fontSize: active ? "2.6rem" : "1.7rem",
                    opacity: active ? 1 : Math.max(0.65, 0.85 - distance * 0.08),
                  }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className={
                    active
                      ? "text-shadow-nxe font-semibold tracking-tight text-white"
                      : "text-shadow-nxe font-light tracking-tight text-nxe-green-bright"
                  }
                >
                  {cat.label}
                </motion.span>
              </button>
            </li>
          );
        })}
      </motion.ul>
    </nav>
  );
}
