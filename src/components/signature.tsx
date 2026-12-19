"use client";
import { forwardRef, useEffect, useRef, useState, useId } from "react";
import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { Card, Select } from "./core.js";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./navigation.js";
import { CopyButton } from "./products.js";
import { useReducedMotion } from "../hooks/browser.js";
import { cx } from "../utils/classes.js";

export interface SpotlightCardProps extends ComponentPropsWithoutRef<"div"> {
  effect?: boolean;
}
export const SpotlightCard = forwardRef<HTMLDivElement, SpotlightCardProps>(
  function SpotlightCard(
    { effect = true, className, onPointerMove, onPointerLeave, ...props },
    ref,
  ) {
    const reduced = useReducedMotion();
    return (
      <Card
        {...props}
        ref={ref}
        className={cx(
          "vl-spotlight",
          effect && !reduced && "vl-spotlight-enabled",
          className,
        )}
        onPointerMove={(event) => {
          onPointerMove?.(event);
          if (
            event.defaultPrevented ||
            !effect ||
            reduced ||
            event.pointerType === "touch"
          )
            return;
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--vl-pointer-x",
            `${event.clientX - bounds.left}px`,
          );
          event.currentTarget.style.setProperty(
            "--vl-pointer-y",
            `${event.clientY - bounds.top}px`,
          );
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          event.currentTarget.style.removeProperty("--vl-pointer-x");
          event.currentTarget.style.removeProperty("--vl-pointer-y");
        }}
      />
    );
  },
);
export interface BorderBeamProps extends ComponentPropsWithoutRef<"div"> {
  duration?: number;
  color?: string;
  radius?: CSSProperties["borderRadius"];
  animated?: boolean;
}
/** Wrapper with a decorative inset border; no overlay intercepts content. */
export const BorderBeam = forwardRef<HTMLDivElement, BorderBeamProps>(
  function BorderBeam(
    {
      duration = 6,
      color = "var(--vl-primary)",
      radius = "var(--vl-radius-xl)",
      animated = true,
      className,
      style,
      ...props
    },
    ref,
  ) {
    return (
      <div
        {...props}
        ref={ref}
        data-animated={animated}
        className={cx("vl-border-beam", className)}
        style={
          {
            "--vl-beam-duration": `${Math.max(0.1, duration)}s`,
            "--vl-beam-color": color,
            borderRadius: radius,
            ...style,
          } as CSSProperties
        }
      />
    );
  },
);
export const AnimatedTabs = Tabs;
export const AnimatedTabsTrigger = TabsTrigger;
export const AnimatedTabsContent = TabsContent;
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
export interface NumberTickerProps extends Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> {
  value: number;
  locale?: string;
  format?: Intl.NumberFormatOptions;
  duration?: number;
}
export function NumberTicker({
  value,
  locale = "en-US",
  format,
  duration = 600,
  className,
  ...props
}: NumberTickerProps) {
  const [display, setDisplay] = useState(value);
  const previous = useRef(value);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (
      reduced ||
      duration <= 0 ||
      !Number.isFinite(value) ||
      !Number.isFinite(previous.current)
    ) {
      previous.current = value;
      setDisplay(value);
      return;
    }
    const from = previous.current;
    const start = performance.now();
    let frame = 0;
    const tick = (time: number) => {
      const progress = Math.min(1, (time - start) / duration);
      const next = from + (value - from) * (1 - Math.pow(1 - progress, 3));
      previous.current = next;
      setDisplay(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, reduced]);
  const formatter = new Intl.NumberFormat(locale, format);
  return (
    <span {...props} className={cx("vl-number-ticker", className)}>
      <span className="vl-sr-only">{formatter.format(value)}</span>
      <span aria-hidden="true">{formatter.format(display)}</span>
    </span>
  );
}
export interface CopyCommandProps extends Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> {
  packageName?: string;
  commands?: Partial<Record<"npm" | "pnpm" | "yarn" | "bun", string>>;
}
export function CopyCommand({
  packageName = "@velori/ui",
  commands,
  className,
  ...props
}: CopyCommandProps) {
  const [manager, setManager] = useState<"npm" | "pnpm" | "yarn" | "bun">(
    "npm",
  );
  const available = commands ?? {
    npm: `npm install ${packageName}`,
    pnpm: `pnpm add ${packageName}`,
    yarn: `yarn add ${packageName}`,
    bun: `bun add ${packageName}`,
  };
  const selected = available[manager]
    ? manager
    : (Object.keys(available)[0] as typeof manager);
  const command = available[selected] ?? "";
  return (
    <div {...props} className={cx("vl-copy-command", className)}>
      <Select
        aria-label="Package manager"
        value={selected ?? ""}
        onChange={(event) => setManager(event.target.value as typeof manager)}
      >
        {Object.keys(available).map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </Select>
      <code tabIndex={0}>{command}</code>
      <CopyButton
        text={command}
        disabled={!command}
        variant="outline"
        aria-label="Copy installation command"
      />
    </div>
  );
}
export interface ComponentPreviewProps extends Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> {
  preview: ReactNode;
  code: string;
  codeContent?: ReactNode;
  viewportSizes?: readonly number[];
}
export function ComponentPreview({
  preview,
  code,
  codeContent,
  viewportSizes = [320, 768, 1024],
  className,
  ...props
}: ComponentPreviewProps) {
  const [theme, setTheme] = useState("system");
  const [width, setWidth] = useState("100%");
  const id = useId();
  return (
    <div {...props} className={cx("vl-component-preview", className)}>
      <div className="vl-preview-controls">
        <label htmlFor={`${id}-theme`}>Preview theme</label>
        <Select
          id={`${id}-theme`}
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </Select>
        <label htmlFor={`${id}-width`}>Preview width</label>
        <Select
          id={`${id}-width`}
          value={width}
          onChange={(e) => setWidth(e.target.value)}
        >
          <option value="100%">Responsive</option>
          {viewportSizes.map((size) => (
            <option key={size} value={`${size}px`}>
              {size}px
            </option>
          ))}
        </Select>
      </div>
      <Tabs defaultValue="preview">
        <TabsList aria-label="Component view">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <div className="vl-preview-scroll">
            <div
              data-vl-theme={theme}
              className="vl-preview-stage"
              style={{ width, maxWidth: "100%" }}
            >
              {preview}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="code">
          {codeContent ?? (
            <pre className="vl-code" tabIndex={0}>
              <code>{code}</code>
            </pre>
          )}
          <CopyButton text={code}>Copy code</CopyButton>
        </TabsContent>
      </Tabs>
    </div>
  );
}
export const BentoGrid = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div">
>(function BentoGrid({ className, ...props }, ref) {
  return (
    <div {...props} ref={ref} className={cx("vl-bento-grid", className)} />
  );
});
export const BentoItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & { span?: 1 | 2 | 3 }
>(function BentoItem({ span = 1, className, ...props }, ref) {
  return (
    <Card
      {...props}
      ref={ref}
      className={cx("vl-bento-item", `vl-bento-span-${span}`, className)}
    />
  );
});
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
