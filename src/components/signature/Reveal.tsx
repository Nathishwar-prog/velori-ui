"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef, useEffect, useRef } from "react";
import { useReducedMotion } from "../../internal/useReducedMotion.js";

export interface RevealProps extends ComponentPropsWithoutRef<"div"> {
  once?: boolean;
  distance?: number;
  duration?: number;
}

/** SSR content is visible. Animation starts only when the element enters the viewport. */
export const Reveal = forwardRef<HTMLDivElement, RevealProps>(function Reveal(
  { once = true, distance = 12, duration = 350, ...props },
  ref,
) {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const seen = useRef(false);
  useEffect(() => {
    const node = nodeRef.current;
    if (
      !node ||
      reduced ||
      typeof IntersectionObserver === "undefined" ||
      !node.animate ||
      (once && seen.current)
    )
      return;
    let animation: Animation | undefined;
    let inside = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !inside) {
        seen.current = true;
        animation?.cancel();
        animation = node.animate(
          [
            { opacity: 0, transform: `translateY(${distance}px)` },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: Math.max(0, duration),
            easing: "cubic-bezier(.2,.8,.2,1)",
          },
        );
        if (once) observer.disconnect();
      }
      inside = entry.isIntersecting;
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [once, distance, duration, reduced]);
  return (
    <div
      {...props}
      ref={(node) => {
        nodeRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
    />
  );
});
