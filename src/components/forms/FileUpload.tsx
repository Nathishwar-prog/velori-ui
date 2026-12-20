"use client";
import type { ChangeEvent, ComponentPropsWithoutRef } from "react";
import { forwardRef, useId, useState } from "react";
import { useControllableState } from "../../internal/useControllableState.js";
import { cx } from "../../utils/classes.js";
import { Button } from "../actions/Button.js";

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
