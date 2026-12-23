import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TicketPriorityBadge } from "../TicketPriorityBadge";

describe("TicketPriorityBadge", () => {
  const priorities = [
    ["low", "Thấp"],
    ["medium", "Trung bình"],
    ["high", "Cao"],
    ["urgent", "Khẩn cấp"],
  ] as const;

  it.each(priorities)("renders priority %s correctly", (priority, label) => {
    render(<TicketPriorityBadge priority={priority} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
