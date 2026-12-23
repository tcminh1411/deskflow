import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TicketStatusBadge } from "../TicketStatusBadge";

describe("TicketStatusBadge", () => {
  const statuses = [
    ["open", "Chờ nhận"],
    ["assigned", "Đã phân công"],
    ["in_progress", "Đang xử lý"],
    ["resolved", "Chờ xác nhận"],
    ["closed", "Đã đóng"],
    ["cancelled", "Đã hủy"],
  ] as const;

  it.each(statuses)("renders status %s correctly", (status, label) => {
    render(<TicketStatusBadge status={status} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
