import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { vi, describe, test, expect, beforeEach } from "vitest";

import Login from "./Login";
import { store } from "../../redux/store";
import axiosClient from "../../api/axioaClient";

vi.mock("../../api/axioaClient", () => ({
  default: {
    post: vi.fn()
  }
}));

vi.mock("@react-oauth/google", () => ({
  GoogleLogin: () => <div>Google Login</div>
}));

const renderLogin = () =>
  render(
    <Provider store={store}>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </Provider>
  );

describe("Login Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders login form", () => {
    renderLogin();

    expect(screen.getByText("ברוכים הבאים")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "התחבר" })
    ).toBeInTheDocument();
  });

  test("login button disabled initially", () => {
    renderLogin();

    expect(
      screen.getByRole("button", { name: "התחבר" })
    ).toBeDisabled();
  });

  test("enables button for valid email", async () => {
    const user = userEvent.setup();

    renderLogin();

    const inputs = screen.getAllByRole("textbox");

    await user.type(inputs[0], "ישראל");
    await user.type(inputs[1], "test@test.com");

    expect(
      screen.getByRole("button", { name: "התחבר" })
    ).toBeEnabled();
  });

  test("enables button for valid phone", async () => {
    const user = userEvent.setup();

    renderLogin();

    const inputs = screen.getAllByRole("textbox");

    await user.type(inputs[0], "ישראל");
    await user.type(inputs[1], "0501234567");

    expect(
      screen.getByRole("button", { name: "התחבר" })
    ).toBeEnabled();
  });

  test("calls api on login", async () => {
    const user = userEvent.setup();

    vi.mocked(axiosClient.post).mockResolvedValue({
      data: {}
    } as any);

    renderLogin();

    const inputs = screen.getAllByRole("textbox");

    await user.type(inputs[0], "ישראל");
    await user.type(inputs[1], "test@test.com");

    await user.click(
      screen.getByRole("button", { name: "התחבר" })
    );

    expect(axiosClient.post).toHaveBeenCalled();
  });
});