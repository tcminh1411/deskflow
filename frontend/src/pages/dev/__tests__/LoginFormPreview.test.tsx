import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginFormPreview } from "../LoginFormPreview";

describe("LoginFormPreview", () => {
  it("shows validation errors for empty fields", async () => {
    const user = userEvent.setup();

    render(<LoginFormPreview />);

    await user.click(screen.getByRole("button", { name: "Kiểm tra đăng nhập" }));

    expect(await screen.findByText("Vui lòng nhập email.")).toBeInTheDocument();

    expect(await screen.findByText("Vui lòng nhập mật khẩu.")).toBeInTheDocument();
  });

  it("rejects an invalid email address", async () => {
    const user = userEvent.setup();

    render(<LoginFormPreview />);

    await user.type(screen.getByLabelText("Email công ty"), "abc");
    await user.type(screen.getByLabelText("Mật khẩu"), "12345678");

    await user.click(screen.getByRole("button", { name: "Kiểm tra đăng nhập" }));

    expect(await screen.findByText("Email không đúng định dạng.")).toBeInTheDocument();
  });

  it("accepts valid form input", async () => {
    const user = userEvent.setup();

    render(<LoginFormPreview />);

    await user.type(screen.getByLabelText("Email công ty"), "minh@example.com");

    await user.type(screen.getByLabelText("Mật khẩu"), "12345678");

    await user.click(screen.getByRole("button", { name: "Kiểm tra đăng nhập" }));

    expect(await screen.findByRole("status")).toHaveTextContent("Dữ liệu hợp lệ.");
  });

  it("toggles password visibility", async () => {
    const user = userEvent.setup();

    render(<LoginFormPreview />);

    const password = screen.getByLabelText("Mật khẩu");

    expect(password).toHaveAttribute("type", "password");

    await user.click(screen.getByRole("button", { name: "Hiện mật khẩu" }));

    expect(password).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Ẩn mật khẩu" }));

    expect(password).toHaveAttribute("type", "password");
  });
});
