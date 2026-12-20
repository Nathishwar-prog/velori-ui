import { createRef, useState } from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import axe from "axe-core";
import {
  Button,
  Field,
  Input,
  Checkbox,
  OTPInput,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  FileUpload,
  ToastProvider,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastViewport,
  SearchInput,
  NumberTicker,
  AsyncButton,
} from "../src/index.js";
import { Combobox } from "../src/components/forms/Combobox.js";
import { DataTable } from "../src/components/display/DataTable.js";

describe("native controls", () => {
  it("preserves refs, button types, submission and loading semantics", async () => {
    const user = userEvent.setup();
    const submit = vi.fn((e) => e.preventDefault());
    const ref = createRef<HTMLButtonElement>();
    render(
      <form onSubmit={submit}>
        <Button ref={ref}>Ordinary</Button>
        <Button type="submit">Save</Button>
        <Button loading type="submit">
          Wait
        </Button>
      </form>,
    );
    expect(ref.current).toBe(screen.getByText("Ordinary"));
    await user.click(screen.getByText("Ordinary"));
    expect(submit).not.toHaveBeenCalled();
    await user.click(screen.getByText("Save"));
    expect(submit).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Wait")).toBeDisabled();
  });
  it("associates field labels, descriptions and errors and submits native values", () => {
    const { container } = render(
      <form>
        <Field label="Email" description="Work address" error="Required">
          <Input name="email" defaultValue="a@example.com" />
        </Field>
        <Checkbox name="accepted" defaultChecked />
        <OTPInput aria-label="Code" name="code" defaultValue="001234" />
      </form>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("Work address Required");
    expect(input).toHaveAttribute("aria-invalid", "true");
    const data = new FormData(container.querySelector("form")!);
    expect(data.get("email")).toBe("a@example.com");
    expect(data.get("accepted")).toBe("on");
    expect(data.get("code")).toBe("001234");
  });
  it("clears controlled search and returns focus", async () => {
    const user = userEvent.setup();
    function Fixture() {
      const [value, setValue] = useState("query");
      return (
        <SearchInput
          aria-label="Search"
          value={value}
          onValueChange={setValue}
        />
      );
    }
    render(<Fixture />);
    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });
  it("validates file picker and drag/drop without transport", async () => {
    const change = vi.fn();
    const reject = vi.fn();
    render(
      <FileUpload
        label="Documents"
        accept=".txt"
        maxSize={4}
        files={[]}
        onFilesChange={change}
        onReject={reject}
      />,
    );
    const file = new File(["ok"], "note.txt", { type: "text/plain" });
    const bad = new File(["too big"], "bad.txt", { type: "text/plain" });
    fireEvent.change(screen.getByLabelText("Documents"), {
      target: { files: [file, bad] },
    });
    expect(change).toHaveBeenCalledWith([file]);
    expect(reject.mock.calls[0][0][0].reason).toBe("File is too large");
    expect(screen.getByRole("status")).toHaveTextContent("bad.txt");
  });
  it("prevents repeat async clicks when configured", async () => {
    const click = vi.fn();
    render(
      <AsyncButton status="loading" onClick={click}>
        Save
      </AsyncButton>,
    );
    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });
});
describe("accessible interactions", () => {
  it("dialog enters, contains and restores focus with Escape", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open settings</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Change your profile</DialogDescription>
          <Input aria-label="Name" />
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>,
    );
    await user.click(screen.getByText("Open settings"));
    expect(screen.getByLabelText("Name")).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByText("Close")).toHaveFocus();
    await user.tab();
    expect(screen.getByLabelText("Name")).toHaveFocus();
    await user.keyboard("{Escape}");
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
    expect(screen.getByText("Open settings")).toHaveFocus();
  });
  it("tabs navigate with arrows and skip disabled triggers", async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="one">
        <TabsList aria-label="Views">
          <TabsTrigger value="one">One</TabsTrigger>
          <TabsTrigger value="skip" disabled>
            Skip
          </TabsTrigger>
          <TabsTrigger value="two">Two</TabsTrigger>
        </TabsList>
        <TabsContent value="one">First view</TabsContent>
        <TabsContent value="two">Second view</TabsContent>
      </Tabs>,
    );
    screen.getByRole("tab", { name: "One" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Two" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Second view");
  });
  it("menu has keyboard selection and focus return", async () => {
    const user = userEvent.setup();
    const select = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button>Actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem disabled>Unavailable</DropdownMenuItem>
          <DropdownMenuItem onSelect={select}>Rename</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    screen.getByText("Actions").focus();
    await user.keyboard("{Enter}");
    await waitFor(() =>
      expect(screen.getByRole("menuitem", { name: "Rename" })).toHaveFocus(),
    );
    await user.keyboard("{Enter}");
    expect(select).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.getByText("Actions")).toHaveFocus());
  });
  it("combobox filters and selects via keyboard and submits its key", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const { container } = render(
      <form>
        <Combobox
          label="City"
          name="city"
          options={[
            { id: "chennai", label: "Chennai" },
            { id: "salem", label: "Salem" },
          ]}
          onSelectionChange={change}
        />
      </form>,
    );
    const input = screen.getByRole("combobox");
    await user.type(input, "Sal");
    await user.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(change).toHaveBeenCalledWith("salem"));
    expect(new FormData(container.querySelector("form")!).get("city")).toBe(
      "salem",
    );
  });
  it("toast exposes an announcement region and dismissible content", async () => {
    render(
      <ToastProvider>
        <Toast defaultOpen>
          <ToastTitle>Saved</ToastTitle>
          <ToastDescription>Profile updated</ToastDescription>
        </Toast>
        <ToastViewport />
      </ToastProvider>,
    );
    await waitFor(() =>
      expect(document.querySelector('[role="status"]')).toBeTruthy(),
    );
    expect(screen.getAllByText("Profile updated").length).toBeGreaterThan(0);
  });
  it("representative form, navigation and presentation pass axe structural rules", async () => {
    const { container } = render(
      <main>
        <h1>Profile</h1>
        <Field label="Name">
          <Input />
        </Field>
        <Button>Save</Button>
        <NumberTicker value={1200} />
      </main>,
    );
    const result = await axe.run(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(result.violations).toEqual([]);
  });
  it("data table sorts, filters, paginates and selects by stable id", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <DataTable
        caption="People"
        rows={[
          { id: "b", name: "Zoe" },
          { id: "a", name: "Amy" },
        ]}
        columns={[
          { id: "name", header: "Name", value: (r) => r.name, sortable: true },
        ]}
        getRowId={(r) => r.id}
        pageSize={1}
        selectable
        onSelectionChange={change}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Name" }));
    expect(screen.getByText("Amy")).toBeVisible();
    await user.click(screen.getByRole("checkbox", { name: "Select row a" }));
    expect(change).toHaveBeenCalledWith(["a"]);
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Zoe")).toBeVisible();
    await user.type(screen.getByRole("searchbox"), "Amy");
    expect(screen.getByText("Amy")).toBeVisible();
  });
});

it("command palette restores focus to its external opener", async () => {
  const { CommandPalette } =
    await import("../src/components/overlays/CommandPalette.js");
  const user = userEvent.setup();
  function Fixture() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Commands</Button>
        <CommandPalette
          open={open}
          onOpenChange={setOpen}
          commands={[{ id: "save", label: "Save project", onSelect: () => {} }]}
        />
      </>
    );
  }
  render(<Fixture />);
  await user.click(screen.getByText("Commands"));
  expect(screen.getByRole("combobox")).toHaveFocus();
  await user.keyboard("{Escape}");
  if (screen.queryByRole("dialog")) await user.keyboard("{Escape}");
  await waitFor(() =>
    expect(screen.getByRole("button", { name: "Commands" })).toHaveFocus(),
  );
});
it("copy failure offers selectable manual-copy fallback", async () => {
  const { CopyButton } = await import("../src/index.js");
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
  });
  render(<CopyButton text="npm install @velori/ui" />);
  fireEvent.click(screen.getByRole("button", { name: "Copy" }));
  await waitFor(() =>
    expect(screen.getByLabelText("Text to copy manually")).toHaveValue(
      "npm install @velori/ui",
    ),
  );
  expect(screen.getByRole("status")).toHaveTextContent("Copy failed");
});
it("single-file drop respects multiple=false even with larger maxFiles", () => {
  const change = vi.fn();
  const { container } = render(
    <FileUpload label="Asset" maxFiles={3} onFilesChange={change} />,
  );
  const first = new File(["a"], "a.txt");
  const second = new File(["b"], "b.txt");
  fireEvent.drop(container.firstChild!, {
    dataTransfer: { files: [first, second] },
  });
  expect(change).toHaveBeenCalledWith([first]);
  expect(screen.getByRole("status")).toHaveTextContent("Too many files");
});
