import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import AppRouter from "../../router/app-router/app-router.tsx";
import { ReactNode } from "react";

export const renderWithRouter = (
  component: ReactNode,
  initialRoute: string = "/",
) => {
  return render(
    <MemoryRouter>
      <AppRouter />
      {component}
    </MemoryRouter>,
  );
};
