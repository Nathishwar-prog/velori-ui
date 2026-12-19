"use client";
import { forwardRef, createContext, useContext, useId } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import {
  Avatar as A,
  RadioGroup as R,
  Switch as S,
  Slider as Sl,
} from "radix-ui";
import { Button } from "./button/Button.js";
import type { ButtonProps } from "./button/Button.js";
import { cx } from "../utils/classes.js";

export const IconButton = forwardRef<
  HTMLButtonElement,
  ButtonProps & { "aria-label": string }
>(function IconButton(props, ref) {
  return <Button size="icon" {...props} ref={ref} />;
});
export const ButtonGroup = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div">
>(function ButtonGroup({ className, ...props }, ref) {
  return (
    <div
      role="group"
      {...props}
      ref={ref}
      className={cx("vl-button-group", className)}
    />
  );
});
export const Link = forwardRef<
  HTMLAnchorElement,
  ComponentPropsWithoutRef<"a">
>(function Link({ className, rel, target, ...props }, ref) {
  return (
    <a
      {...props}
      ref={ref}
      target={target}
      rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
      className={cx("vl-link", className)}
    />
  );
});

interface FieldContextValue {
  id: string;
  description?: string;
  invalid?: boolean;
}
const FieldContext = createContext<FieldContextValue | null>(null);
function useField(props: {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: ComponentPropsWithoutRef<"input">["aria-invalid"];
}) {
  const field = useContext(FieldContext);
  return {
    id: props.id ?? field?.id,
    "aria-describedby":
      [field?.description, props["aria-describedby"]]
        .filter(Boolean)
        .join(" ") || undefined,
    "aria-invalid": props["aria-invalid"] ?? field?.invalid,
  };
}
export const Label = forwardRef<
  HTMLLabelElement,
  ComponentPropsWithoutRef<"label">
>(function Label({ className, htmlFor, ...props }, ref) {
  const field = useContext(FieldContext);
  return (
    <label
      {...props}
      htmlFor={htmlFor ?? field?.id}
      ref={ref}
      className={cx("vl-label", className)}
    />
  );
});
export interface FieldProps extends ComponentPropsWithoutRef<"div"> {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  controlId?: string;
}
/** Wrap one control. Compound groups should use fieldset/legend. */
export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(
  { label, description, error, controlId, children, className, ...props },
  ref,
) {
  const generated = useId();
  const id = controlId ?? generated;
  const describedBy =
    [description ? `${id}-description` : "", error ? `${id}-error` : ""]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <FieldContext.Provider
      value={{ id, description: describedBy, invalid: !!error }}
    >
      <div {...props} ref={ref} className={cx("vl-field", className)}>
        <Label>{label}</Label>
        {children}
        {description && (
          <div id={`${id}-description`} className="vl-description">
            {description}
          </div>
        )}
        {error && (
          <div id={`${id}-error`} className="vl-error">
            {error}
          </div>
        )}
      </div>
    </FieldContext.Provider>
  );
});
export const Input = forwardRef<
  HTMLInputElement,
  ComponentPropsWithoutRef<"input">
>(function Input({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <input
      {...props}
      {...field}
      ref={ref}
      className={cx("vl-control vl-input", className)}
    />
  );
});
export const Textarea = forwardRef<
  HTMLTextAreaElement,
  ComponentPropsWithoutRef<"textarea">
>(function Textarea({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <textarea
      rows={4}
      {...props}
      {...field}
      ref={ref}
      className={cx("vl-control vl-textarea", className)}
    />
  );
});
export const Select = forwardRef<
  HTMLSelectElement,
  ComponentPropsWithoutRef<"select">
>(function Select({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <select
      {...props}
      {...field}
      ref={ref}
      className={cx("vl-control vl-select", className)}
    />
  );
});
export const Checkbox = forwardRef<
  HTMLInputElement,
  Omit<ComponentPropsWithoutRef<"input">, "type">
>(function Checkbox({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <input
      {...props}
      {...field}
      type="checkbox"
      ref={ref}
      className={cx("vl-control vl-checkbox", className)}
    />
  );
});
export const RadioGroup = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof R.Root>
>(function RadioGroup({ className, ...props }, ref) {
  return (
    <R.Root {...props} ref={ref} className={cx("vl-radio-group", className)} />
  );
});
export const RadioGroupItem = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof R.Item>
>(function RadioGroupItem({ className, children, ...props }, ref) {
  return (
    <R.Item
      {...props}
      ref={ref}
      className={cx("vl-control vl-radio", className)}
    >
      <R.Indicator className="vl-radio-dot" />
      {children}
    </R.Item>
  );
});
export const Switch = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof S.Root>
>(function Switch({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <S.Root
      {...props}
      {...field}
      ref={ref}
      className={cx("vl-control vl-switch", className)}
    >
      <S.Thumb className="vl-switch-thumb" />
    </S.Root>
  );
});
export interface SliderProps extends ComponentPropsWithoutRef<typeof Sl.Root> {
  thumbLabels: string[];
}
export const Slider = forwardRef<HTMLSpanElement, SliderProps>(function Slider(
  { className, thumbLabels, ...props },
  ref,
) {
  return (
    <Sl.Root {...props} ref={ref} className={cx("vl-slider", className)}>
      <Sl.Track className="vl-slider-track">
        <Sl.Range className="vl-slider-range" />
      </Sl.Track>
      {thumbLabels.map((label, index) => (
        <Sl.Thumb
          key={index}
          aria-label={label}
          className="vl-control vl-slider-thumb"
        />
      ))}
    </Sl.Root>
  );
});
export interface OTPInputProps extends Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "size"
> {
  length?: number;
}
/** Single native field: autofill, paste, selection, form submission and leading zeroes work. */
export const OTPInput = forwardRef<HTMLInputElement, OTPInputProps>(
  function OTPInput({ length = 6, ...props }, ref) {
    return (
      <Input
        autoComplete="one-time-code"
        inputMode="numeric"
        pattern={`[0-9]{${length}}`}
        minLength={length}
        maxLength={length}
        {...props}
        type="text"
        ref={ref}
      />
    );
  },
);
export const Card = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function Card({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cx("vl-card", className)} />;
  },
);
export const Badge = forwardRef<
  HTMLSpanElement,
  ComponentPropsWithoutRef<"span"> & {
    tone?: "neutral" | "success" | "warning" | "danger" | "info";
  }
>(function Badge({ className, tone = "neutral", ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={cx("vl-badge", `vl-tone-${tone}`, className)}
    />
  );
});
export interface AvatarProps extends ComponentPropsWithoutRef<typeof A.Root> {
  src?: string;
  alt: string;
  fallback: ReactNode;
}
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, alt, fallback, className, ...props },
  ref,
) {
  return (
    <A.Root {...props} ref={ref} className={cx("vl-avatar", className)}>
      <A.Image src={src} alt={alt} className="vl-avatar-image" />
      <A.Fallback
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={!alt || undefined}
      >
        {fallback}
      </A.Fallback>
    </A.Root>
  );
});
export const AvatarGroup = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div">
>(function AvatarGroup({ className, ...props }, ref) {
  return (
    <div {...props} ref={ref} className={cx("vl-avatar-group", className)} />
  );
});
export const Separator = forwardRef<
  HTMLHRElement,
  ComponentPropsWithoutRef<"hr">
>(function Separator({ className, ...props }, ref) {
  return <hr {...props} ref={ref} className={cx("vl-separator", className)} />;
});
export const Skeleton = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div">
>(function Skeleton({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      aria-hidden="true"
      className={cx("vl-skeleton", className)}
    />
  );
});
export function Spinner({
  label = "Loading",
  className,
  ...props
}: ComponentPropsWithoutRef<"span"> & { label?: string }) {
  return (
    <span {...props} role="status" className={className}>
      <span className="vl-spinner" aria-hidden="true" />
      <span className="vl-sr-only">{label}</span>
    </span>
  );
}
export function EmptyState({
  title,
  description,
  children,
  className,
  ...props
}: Omit<ComponentPropsWithoutRef<"div">, "title"> & {
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div {...props} className={cx("vl-empty", className)}>
      <h3>{title}</h3>
      {description && <p className="vl-description">{description}</p>}
      {children}
    </div>
  );
}
export const Alert = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & {
    tone?: "info" | "success" | "warning" | "danger";
  }
>(function Alert({ tone = "info", className, ...props }, ref) {
  return (
    <div
      role="status"
      {...props}
      ref={ref}
      className={cx("vl-alert", `vl-tone-${tone}`, className)}
    />
  );
});
export const Progress = forwardRef<
  HTMLProgressElement,
  ComponentPropsWithoutRef<"progress">
>(function Progress({ className, ...props }, ref) {
  return (
    <progress
      max={100}
      {...props}
      ref={ref}
      className={cx("vl-progress", className)}
    />
  );
});
export function StatCard({
  label,
  value,
  detail,
  ...props
}: ComponentPropsWithoutRef<"div"> & {
  label: ReactNode;
  value: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <Card {...props}>
      <div className="vl-description">{label}</div>
      <div className="vl-stat-value">{value}</div>
      {detail && <div className="vl-description">{detail}</div>}
    </Card>
  );
}
export const Table = forwardRef<
  HTMLTableElement,
  ComponentPropsWithoutRef<"table">
>(function Table({ className, ...props }, ref) {
  return <table {...props} ref={ref} className={cx("vl-table", className)} />;
});
export const TableHead = forwardRef<
  HTMLTableSectionElement,
  ComponentPropsWithoutRef<"thead">
>(function TableHead(props, ref) {
  return <thead {...props} ref={ref} />;
});
export const TableBody = forwardRef<
  HTMLTableSectionElement,
  ComponentPropsWithoutRef<"tbody">
>(function TableBody(props, ref) {
  return <tbody {...props} ref={ref} />;
});
export const TableRow = forwardRef<
  HTMLTableRowElement,
  ComponentPropsWithoutRef<"tr">
>(function TableRow(props, ref) {
  return <tr {...props} ref={ref} />;
});
export const TableHeader = forwardRef<
  HTMLTableCellElement,
  ComponentPropsWithoutRef<"th">
>(function TableHeader(props, ref) {
  return <th scope="col" {...props} ref={ref} />;
});
export const TableCell = forwardRef<
  HTMLTableCellElement,
  ComponentPropsWithoutRef<"td">
>(function TableCell(props, ref) {
  return <td {...props} ref={ref} />;
});
export const TableCaption = forwardRef<
  HTMLTableCaptionElement,
  ComponentPropsWithoutRef<"caption">
>(function TableCaption(props, ref) {
  return <caption {...props} ref={ref} />;
});
