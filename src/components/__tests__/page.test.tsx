import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

describe("JK Hospital home page", () => {
  it("presents the core care story and verified credentials", () => {
    render(<Home />);

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Care that feels personal\. Medicine that moves forward\./i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Specialist care, thoughtfully connected/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Find us in Lakshmipura/i })).toBeInTheDocument();
    expect(screen.getAllByText(/100 beds/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Level 3/i).length).toBeGreaterThan(0);
  });

  it("exposes resilient native contact actions", () => {
    render(<Home />);

    expect(screen.getAllByRole("link", { name: /call/i })[0]).toHaveAttribute(
      "href",
      "tel:+918941087719",
    );
    expect(screen.getByRole("link", { name: /email/i })).toHaveAttribute(
      "href",
      "mailto:jkhospital562123@gmail.com",
    );
  });

  it("does not publish obsolete pricing or an online booking promise", () => {
    render(<Home />);

    expect(screen.queryByText(/2022 rate/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/book online/i)).not.toBeInTheDocument();
  });
});
