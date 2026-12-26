import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { HousePicker } from "./HousePicker";

describe("HousePicker", () => {
  beforeEach(() => localStorage.clear());

  it("falls back to Gryffindor, then applies and remembers a choice", () => {
    localStorage.setItem("owl-post-house", "durmstrang");
    const { unmount } = render(<HousePicker />);
    expect(document.documentElement.dataset.house).toBe("gryffindor");

    fireEvent.change(screen.getByRole("combobox", { name: "Your house" }), {
      target: { value: "slytherin" },
    });
    expect(document.documentElement.dataset.house).toBe("slytherin");
    unmount();

    render(<HousePicker />);
    expect(screen.getByRole("combobox")).toHaveProperty("value", "slytherin");
  });
});
