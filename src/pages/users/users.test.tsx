import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import Users from "./index.tsx";
import { mockUsers } from "./mocks.ts";
import axios from "axios";
import { MemoryRouter, Route, Routes } from "react-router";
import userEvent from "@testing-library/user-event";
import AppRouter from "../../router/app-router/app-router.tsx";

vi.mock("axios");

describe("Users Component", () => {
  beforeEach(() => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockUsers });
  });
  it("renders learn react link", async () => {
    render(
      <MemoryRouter>
        <Users />
      </MemoryRouter>,
    );
    const users = await screen.findAllByTestId("user-item");
    expect(users.length).toBe(2);

    screen.debug();
  });
  it("navigate to user page", async () => {

    render(
      <MemoryRouter initialEntries={["/users"]}>
        <AppRouter />
      </MemoryRouter>,
    );

    const users = await screen.findAllByTestId("user-item");
    await userEvent.click(users[0]);

    expect(await screen.findByTestId("user-page")).toBeInTheDocument();
  });
  afterEach(() => {
    vi.clearAllMocks();
  });
});
