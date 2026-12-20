"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef, useEffect, useRef } from "react";
import { cx } from "../../utils/classes.js";
import { TabsList } from "../navigation/TabsList.js";

/** Indicator tracks Radix active tab through resizing, dynamic labels and selection. */
export const AnimatedTabsList = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof TabsList>
>(function AnimatedTabsList({ className, children, ...props }, ref) {
  const root = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const active = node.querySelector<HTMLElement>(
          '[role="tab"][data-state="active"]',
        );
        if (!active) {
          node.style.setProperty("--vl-indicator-opacity", "0");
          return;
        }
        node.style.setProperty("--vl-indicator-x", `${active.offsetLeft}px`);
        node.style.setProperty("--vl-indicator-y", `${active.offsetTop}px`);
        node.style.setProperty(
          "--vl-indicator-width",
          `${active.offsetWidth}px`,
        );
        node.style.setProperty(
          "--vl-indicator-height",
          `${active.offsetHeight}px`,
        );
        node.style.setProperty("--vl-indicator-opacity", "1");
      });
    };
    const resize =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    const observe = () => {
      resize?.disconnect();
      resize?.observe(node);
      node
        .querySelectorAll('[role="tab"]')
        .forEach((tab) => resize?.observe(tab));
      update();
    };
    const mutation = new MutationObserver(observe);
    mutation.observe(node, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["data-state", "dir"],
    });
    observe();
    window.addEventListener("resize", update);
    return () => {
      resize?.disconnect();
      mutation.disconnect();
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <TabsList
      {...props}
      className={cx("vl-animated-tabs", className)}
      ref={(node) => {
        root.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
    >
      <span className="vl-tab-indicator" aria-hidden="true" />
      {children}
    </TabsList>
  );
});
