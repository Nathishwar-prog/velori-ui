"use client";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "../../internal/useReducedMotion.js";
import { cx } from "../../utils/classes.js";

export interface AnimatedListProps<T> extends Omit<
  ComponentPropsWithoutRef<"ul">,
  "children"
> {
  items: readonly T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  duration?: number;
}

/** Stable keyed DOM with FLIP reordering and enter motion; removals are immediate. */
export function AnimatedList<T>({
  items,
  getKey,
  renderItem,
  duration = 220,
  className,
  ...props
}: AnimatedListProps<T>) {
  const root = useRef<HTMLUListElement | null>(null);
  const positions = useRef(new Map<string, DOMRect>());
  const reduced = useReducedMotion();
  useEffect(() => {
    const nodes = Array.from(root.current?.children ?? []) as HTMLElement[];
    const next = new Map<string, DOMRect>();
    const animations: Animation[] = [];
    nodes.forEach((node) => {
      const key = node.dataset.key!;
      const box = node.getBoundingClientRect();
      next.set(key, box);
      const old = positions.current.get(key);
      if (!reduced && node.animate) {
        const frames = old
          ? [
              {
                transform: `translate(${old.left - box.left}px,${old.top - box.top}px)`,
              },
              { transform: "translate(0,0)" },
            ]
          : [
              { opacity: 0, transform: "translateY(6px)" },
              { opacity: 1, transform: "translateY(0)" },
            ];
        animations.push(
          node.animate(frames, {
            duration: Math.max(0, duration),
            easing: "ease-out",
          }),
        );
      }
    });
    positions.current = next;
    return () => animations.forEach((animation) => animation.cancel());
  }, [items, getKey, duration, reduced]);
  return (
    <ul {...props} ref={root} className={cx("vl-animated-list", className)}>
      {items.map((item) => (
        <li key={getKey(item)} data-key={getKey(item)}>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}
