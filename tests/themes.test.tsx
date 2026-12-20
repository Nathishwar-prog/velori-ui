import { createRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ThemeSurface, Button, Card, SpotlightCard } from "../src/index.js";

it("scopes themes without a provider, preserving DOM props and refs", () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <ThemeSurface
      ref={ref}
      palette="aqua"
      theme="dark"
      motion="none"
      aria-label="Workspace"
      className="custom"
    >
      <ThemeSurface palette="cherry" theme="light" data-testid="inner">
        <Button effect="sheen">Create</Button>
      </ThemeSurface>
    </ThemeSurface>,
  );
  expect(ref.current).toHaveAttribute("data-vl-palette", "aqua");
  expect(ref.current).toHaveAttribute("data-vl-motion", "none");
  expect(ref.current).toHaveClass("custom");
  expect(screen.getByTestId("inner")).toHaveAttribute("data-vl-theme", "light");
});
it("effects preserve native submit and disabled/loading behavior", () => {
  const submit = vi.fn((e: React.FormEvent) => e.preventDefault());
  const click = vi.fn();
  render(
    <form onSubmit={submit}>
      <Button type="submit" effect="sheen">
        Submit
      </Button>
      <Button effect="glow" disabled onClick={click}>
        Disabled effect
      </Button>
      <Button effect="lift" loading onClick={click}>
        Busy effect
      </Button>
    </form>,
  );
  fireEvent.click(screen.getByText("Submit"));
  expect(submit).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByText("Disabled effect"));
  fireEvent.click(screen.getByText("Busy effect"));
  expect(click).not.toHaveBeenCalled();
  expect(screen.getByText("Busy effect").closest("button")).toHaveAttribute(
    "aria-busy",
    "true",
  );
});
it("card effects remain noninteractive and spotlight forwards styling", () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <>
      <Card ref={ref} effect="lift">
        Reading card
      </Card>
      <SpotlightCard
        spotlightColor="#1579e6"
        style={{ padding: 24 }}
        data-testid="spot"
      >
        Content
      </SpotlightCard>
    </>,
  );
  expect(ref.current).not.toHaveAttribute("tabindex");
  expect(ref.current).not.toHaveAttribute("role");
  expect(
    screen.getByTestId("spot").style.getPropertyValue("--vl-spotlight-color"),
  ).toBe("#1579e6");
  expect(screen.getByTestId("spot")).toHaveStyle({ padding: "24px" });
});
