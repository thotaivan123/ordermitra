import { render, screen } from "@testing-library/react";
import { ConfidenceBadge } from "./confidence-badge";

test("renders high confidence with green badge class", () => {
  render(<ConfidenceBadge level="high" />);

  const badge = screen.getByText("High confidence");
  expect(badge).toBeInTheDocument();
  expect(badge).toHaveClass("badge-green");
});

test("renders medium confidence with amber badge class", () => {
  render(<ConfidenceBadge level="medium" />);

  const badge = screen.getByText("Medium confidence");
  expect(badge).toBeInTheDocument();
  expect(badge).toHaveClass("badge-amber");
});

test("renders low confidence with red badge class", () => {
  render(<ConfidenceBadge level="low" />);

  const badge = screen.getByText("Low confidence");
  expect(badge).toBeInTheDocument();
  expect(badge).toHaveClass("badge-red");
});
