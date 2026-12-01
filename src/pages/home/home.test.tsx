import { render, screen, fireEvent } from "@testing-library/react";
import Home from "./index.tsx";

describe("App Component", () => {
    it("getByText check", () => {
        render(<Home />);
        const linkElement = screen.getByText(/Hello world/i);
        expect(linkElement).toBeInTheDocument();
        expect(linkElement).toMatchSnapshot();
    });
    it("queryByText check", () => {
        render(<Home />);
        const linkElement = screen.queryByText(/Hello world 2/i);
        expect(linkElement).toBeNull();
    });
    it("findByText check", async () => {
        render(<Home />);
        const linkElement = await screen.findByText(/Data/i);
        expect(linkElement).toBeInTheDocument();
        expect(linkElement).toHaveStyle({ color: "red" });
    });
    it("click event check", () => {
        render(<Home />);

        const btn = screen.getByTestId("toggle-button");
        expect(screen.queryByTestId("toggle-elem")).toBeNull();

        fireEvent.click(btn);

        expect(screen.getByTestId("toggle-elem")).toBeInTheDocument();

        fireEvent.click(btn);

        expect(screen.queryByTestId("toggle-elem")).toBeNull();
    });
    it("input check", () => {
        render(<Home />);

        const inputElem = screen.getByTestId("input-elem");
        expect(screen.getByTestId("input-value")).toContainHTML("");

        fireEvent.input(inputElem, {
            target: { value: "123" },
        });

        expect(screen.getByTestId("input-value")).toContainHTML("123");
    });
});
