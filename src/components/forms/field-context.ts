"use client";
import type { ComponentPropsWithoutRef } from "react";
import { createContext, useContext } from "react";

interface FieldContextValue {
  id: string;
  description?: string;
  invalid?: boolean;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

export function useField(props: {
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
