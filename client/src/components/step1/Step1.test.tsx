import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import Step1 from "./Step1";
import stepOneReducer from "../../redux/slices/stepOneSlice";
import { vi } from "vitest";

/* ---------------- MOCKS ---------------- */

// axios mock
vi.mock("../../api/axioaClient", () => ({
  default: {
    get: vi.fn((url: string) => {
      if (url.includes("Interests")) {
        return Promise.resolve({ data: ["Sport", "Food"] });
      }
      if (url.includes("Type")) {
        return Promise.resolve({ data: ["Urban", "Nature"] });
      }
      return Promise.resolve({ data: [] });
    }),
  },
}));

// navigate mock
const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<any>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

/* ---------------- STORE ---------------- */

const store = configureStore({
  reducer: {
    stepOne: stepOneReducer,
  },
});

/* ---------------- HELPERS ---------------- */

const renderComponent = () =>
  render(
    <Provider store={store}>
      <MemoryRouter>
        <Step1 />
      </MemoryRouter>
    </Provider>
  );

/* ---------------- TESTS ---------------- */

describe("Step1 Component", () => {
  test("renders main titles", () => {
    renderComponent();

    expect(screen.getByText("פרטי הטיול")).toBeInTheDocument();
    expect(screen.getByText("סגנון טיול")).toBeInTheDocument();
    expect(screen.getByText("תחומי עניין")).toBeInTheDocument();
  });

  test("renders inputs", () => {
    renderComponent();

    expect(screen.getByLabelText("תאריך")).toBeInTheDocument();
    expect(screen.getByLabelText("שעה")).toBeInTheDocument();
  });

  test("loads options from API", async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText("Urban")).toBeInTheDocument();
      expect(screen.getByText("Nature")).toBeInTheDocument();
    });
  });

  test("toggles category selection", async () => {
    renderComponent();

    await waitFor(() => {
      const btn = screen.getByText("Sport");
      fireEvent.click(btn);

      expect(btn.className).toContain("active");
    });
  });

  test("changes date input", () => {
    renderComponent();

    const input = screen.getByLabelText("תאריך") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "2026-01-01" } });

    expect(input.value).toBe("2026-01-01");
  });

  test("changes time input", () => {
    renderComponent();

    const input = screen.getByLabelText("שעה") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "12:30" } });

    expect(input.value).toBe("12:30");
  });

  test("navigates to step2 on next button click", () => {
    renderComponent();

    const btn = screen.getByText("הבא");

    fireEvent.click(btn);

    expect(mockNavigate).toHaveBeenCalledWith("/step2");
  });
});