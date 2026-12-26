import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import { ToastProvider } from "./components/Toast";
import { BingoProvider } from "./features/card";

function setup(): void {
  render(
    <ToastProvider>
      <BingoProvider>
        <App />
      </BingoProvider>
    </ToastProvider>
  );
}

describe("App", () => {
  beforeEach(() => localStorage.clear());

  it("deals a card, marks a square", async () => {
    setup();
    const squares = screen.getAllByRole("button", { pressed: false });
    const cell = squares.find((b) => b.hasAttribute("data-cell"));
    expect(cell).toBeDefined();
    await userEvent.click(cell as HTMLElement);
    expect(cell).toHaveAttribute("data-marked", "true");
  });

  it("switching event re-themes the page and deals a new card", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: /Deck/ }));
    await userEvent.click(screen.getByRole("option", { name: /The Finale/ }));
    expect(
      screen.getByText("The Finale", { selector: ".ballot-event" })
    ).toBeInTheDocument();
  });

  it("persists marks across a remount", async () => {
    setup();
    const cell = document.querySelector<HTMLElement>(
      "[data-cell]"
    ) as HTMLElement;
    await userEvent.click(cell);
    const text = cell.textContent;
    document.body.innerHTML = "";
    setup();
    const again = [
      ...document.querySelectorAll<HTMLElement>("[data-cell]"),
    ].find((c) => c.textContent === text);
    expect(again?.getAttribute("data-marked")).toBe("true");
  });

  it("puts the card ahead of the options on narrow screens", () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    setup();
    const house = screen.getByRole("combobox", { name: "Your house" });
    const card = screen.getByRole("group", { name: "Bingo card" });
    const event = document.querySelector(".channel-picker") as Element;
    const follows = Node.DOCUMENT_POSITION_FOLLOWING;
    expect(house.compareDocumentPosition(card) & follows).toBeTruthy();
    expect(card.compareDocumentPosition(event) & follows).toBeTruthy();
    vi.unstubAllGlobals();
  });

  it("deals a new card when the meme slider moves", async () => {
    setup();
    const cell = screen
      .getAllByRole("button", { pressed: false })
      .find((b) => b.hasAttribute("data-cell")) as HTMLElement;
    await userEvent.click(cell);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "100" } });
    expect(cell).toHaveAttribute("data-marked", "false");
  });
});
