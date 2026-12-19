"use client";
import type { ReactNode } from "react";
import { useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "./overlays.js";
import { Combobox } from "./combobox.js";
import { Button } from "./button/Button.js";
import { useHotkeys } from "../hooks/interaction.js";
export interface CommandItem {
  id: string;
  label: string;
  disabled?: boolean;
  onSelect: () => void;
}
export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands: CommandItem[];
  title?: string;
  description?: ReactNode;
  shortcut?: string;
}
/** Controlled palette; owns navigation only, never executes business logic implicitly. */
export function CommandPalette({
  open,
  onOpenChange,
  commands,
  title = "Commands",
  description = "Search for an action",
  shortcut = "mod+k",
}: CommandPaletteProps) {
  const opener = useRef<HTMLElement | null>(null);
  useHotkeys(shortcut, () => onOpenChange(!open));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onOpenAutoFocus={() => {
          opener.current = document.activeElement as HTMLElement | null;
        }}
        onCloseAutoFocus={(event) => {
          if (opener.current?.isConnected) {
            event.preventDefault();
            opener.current.focus();
          }
        }}
      >
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
        <Combobox
          label="Search commands"
          options={commands}
          menuTrigger="focus"
          selectedKey={null}
          onSelectionChange={(key) => {
            const command = commands.find((c) => c.id === key);
            if (command && !command.disabled) {
              onOpenChange(false);
              command.onSelect();
            }
          }}
        />
        <DialogClose asChild>
          <Button variant="ghost">Close</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
