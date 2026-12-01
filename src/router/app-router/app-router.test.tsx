import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AppRouter from "./app-router.tsx";
import { MemoryRouter } from "react-router";

describe("AppRouter", () => {
  it("navigates by clicking links", async () => {
    render(
      <MemoryRouter>
        <AppRouter />
      </MemoryRouter>,
    );

    expect(await screen.findByTestId("home-page")).toBeInTheDocument();

    const userLink = screen.getByTestId("users-link");

    await userEvent.click(userLink);

    expect(await screen.findByTestId("users-page")).toBeInTheDocument();
  });
  it("incorrect link", async () => {
    render(
      <MemoryRouter initialEntries={["/user11111"]}>
        <AppRouter />
      </MemoryRouter>,
    );

    expect(await screen.findByTestId("error-page")).toBeInTheDocument();
  });
});
