"use client";
import { forwardRef, useId, useRef, useState } from "react";
import type { ChangeEvent, ComponentPropsWithoutRef } from "react";
import { Button } from "./button/Button.js";
import type { ButtonProps } from "./button/Button.js";
import { Input } from "./core.js";
import { useClipboard } from "../hooks/browser.js";
import { useControllableState } from "../hooks/state.js";
import { cx } from "../utils/classes.js";

export interface CopyButtonProps extends ButtonProps {
  text: string;
  onCopyResult?: (success: boolean) => void;
}
export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(
  function CopyButton(
    { text, onCopyResult, children = "Copy", onClick, ...props },
    ref,
  ) {
    const { copy, status } = useClipboard();
    return (
      <span className="vl-copy">
        <Button
          {...props}
          ref={ref}
          onClick={async (event) => {
            onClick?.(event);
            if (!event.defaultPrevented) {
              const success = await copy(text);
              onCopyResult?.(success);
            }
          }}
        >
          {status === "success" ? "Copied" : children}
        </Button>
        <span className="vl-sr-only" role="status">
          {status === "success"
            ? "Copied to clipboard"
            : status === "error"
              ? "Copy failed. Select and copy the text manually."
              : ""}
        </span>
        {status === "error" && (
          <Input
            aria-label="Text to copy manually"
            readOnly
            value={text}
            onFocus={(event) => event.currentTarget.select()}
          />
        )}
      </span>
    );
  },
);
export const PasswordInput = forwardRef<
  HTMLInputElement,
  Omit<ComponentPropsWithoutRef<"input">, "type">
>(function PasswordInput({ className, disabled, ...props }, ref) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="vl-input-group">
      <Input
        {...props}
        ref={ref}
        className={className}
        disabled={disabled}
        type={visible ? "text" : "password"}
      />
      <Button
        variant="ghost"
        disabled={disabled}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        onClick={() => setVisible((v) => !v)}
      >
        {visible ? "Hide" : "Show"}
      </Button>
    </div>
  );
});
export interface SearchInputProps extends Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "value" | "defaultValue"
> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  clearLabel?: string;
}
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      defaultValue = "",
      onValueChange,
      onChange,
      disabled,
      readOnly,
      clearLabel = "Clear search",
      ...props
    },
    ref,
  ) {
    const [query, setQuery] = useControllableState({
      value,
      defaultValue,
      onChange: onValueChange,
    });
    const local = useRef<HTMLInputElement | null>(null);
    return (
      <div className="vl-input-group">
        <Input
          {...props}
          disabled={disabled}
          readOnly={readOnly}
          ref={(node) => {
            local.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) ref.current = node;
          }}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            onChange?.(event);
          }}
        />
        <Button
          variant="ghost"
          disabled={disabled || readOnly || !query}
          aria-label={clearLabel}
          onClick={() => {
            setQuery("");
            local.current?.focus();
          }}
        >
          ×
        </Button>
      </div>
    );
  },
);
export interface FileRejection {
  file: File;
  reason: string;
}
export interface FileUploadProps extends Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "value" | "defaultValue" | "onChange" | "size"
> {
  files?: File[];
  defaultFiles?: File[];
  onFilesChange?: (files: File[]) => void;
  onReject?: (rejections: FileRejection[]) => void;
  maxSize?: number;
  maxFiles?: number;
  label: string;
}
/** Chooses files only; consumer implements transport. Native input remains the picker. */
export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(
  function FileUpload(
    {
      files,
      defaultFiles = [],
      onFilesChange,
      onReject,
      maxSize = Infinity,
      maxFiles,
      accept,
      multiple = false,
      label,
      disabled,
      className,
      id,
      ...props
    },
    ref,
  ) {
    const [selected, setSelected] = useControllableState({
      value: files,
      defaultValue: defaultFiles,
      onChange: onFilesChange,
    });
    const [errors, setErrors] = useState<FileRejection[]>([]);
    const generated = useId();
    const inputId = id ?? generated;
    const choose = (incoming: File[]) => {
      if (disabled) return;
      const accepted: File[] = [];
      const rejected: FileRejection[] = [];
      const types =
        accept
          ?.split(",")
          .map((v) => v.trim().toLowerCase())
          .filter(Boolean) ?? [];
      const limit = Math.max(
        0,
        Math.min(multiple ? Infinity : 1, maxFiles ?? Infinity),
      );
      for (const file of incoming) {
        const matches =
          !types.length ||
          types.some((type) =>
            type.startsWith(".")
              ? file.name.toLowerCase().endsWith(type)
              : type.endsWith("/*")
                ? file.type.toLowerCase().startsWith(type.slice(0, -1))
                : file.type.toLowerCase() === type,
          );
        const reason = !matches
          ? "File type is not accepted"
          : file.size > maxSize
            ? "File is too large"
            : accepted.length >= limit
              ? "Too many files"
              : "";
        if (reason) rejected.push({ file, reason });
        else accepted.push(file);
      }
      setSelected(accepted);
      setErrors(rejected);
      if (rejected.length) onReject?.(rejected);
    };
    return (
      <div
        className={cx("vl-upload", className)}
        data-disabled={disabled || undefined}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = disabled ? "none" : "copy";
        }}
        onDrop={(event) => {
          event.preventDefault();
          choose(Array.from(event.dataTransfer.files));
        }}
      >
        <label className="vl-label" htmlFor={inputId}>
          {label}
        </label>
        <p className="vl-description">Drop files here or choose files.</p>
        <input
          {...props}
          ref={ref}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-describedby={[props["aria-describedby"], `${inputId}-errors`]
            .filter(Boolean)
            .join(" ")}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            choose(Array.from(event.target.files ?? []));
            event.target.value = "";
          }}
        />
        <ul>
          {selected.map((file, index) => (
            <li key={`${file.name}-${file.lastModified}-${index}`}>
              {file.name}{" "}
              <Button
                size="xs"
                variant="ghost"
                disabled={disabled}
                aria-label={`Remove ${file.name}`}
                onClick={() =>
                  setSelected(selected.filter((_, i) => i !== index))
                }
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
        <div id={`${inputId}-errors`} role="status" className="vl-error">
          {errors.map(({ file, reason }, i) => (
            <div key={i}>
              {file.name}: {reason}
            </div>
          ))}
        </div>
      </div>
    );
  },
);
export interface AsyncButtonProps extends ButtonProps {
  status: "idle" | "loading" | "success" | "error";
  successText?: string;
  errorText?: string;
  preventRepeat?: boolean;
}
export const AsyncButton = forwardRef<HTMLButtonElement, AsyncButtonProps>(
  function AsyncButton(
    {
      status,
      successText = "Saved",
      errorText = "Try again",
      preventRepeat = true,
      disabled,
      children,
      className,
      ...props
    },
    ref,
  ) {
    return (
      <Button
        {...props}
        ref={ref}
        className={cx("vl-async-button", className)}
        disabled={disabled || (preventRepeat && status === "loading")}
        aria-busy={status === "loading"}
        data-status={status}
      >
        <span className="vl-async-reserve" aria-hidden="true">
          {children}
        </span>
        <span className="vl-async-label">
          {status === "loading" ? (
            <>
              <span className="vl-spinner" aria-hidden="true" />
              {props.loadingText ?? "Loading"}
            </>
          ) : status === "success" ? (
            successText
          ) : status === "error" ? (
            errorText
          ) : (
            children
          )}
        </span>
      </Button>
    );
  },
);
