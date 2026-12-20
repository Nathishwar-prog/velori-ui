"use client";
import type { ComponentPropsWithoutRef } from "react";
import { useState } from "react";
import { cx } from "../../utils/classes.js";
import { CopyButton } from "../actions/CopyButton.js";
import { Select } from "../forms/Select.js";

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
