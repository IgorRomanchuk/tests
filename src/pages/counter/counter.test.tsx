import Counter from "./index.tsx";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { createReduxStore } from "../../shared/store/store.ts";
import userEvent from "@testing-library/user-event";

describe("Counter test", () => {
  test("Test router", async () => {
    const { getByTestId } = render(
      <Provider store={createReduxStore()}>
        <Counter />
      </Provider>,
    );

    const incrementBtn = getByTestId("increment-btn");
    expect(getByTestId("value-title")).toHaveTextContent("0");
    await userEvent.click(incrementBtn);
    expect(getByTestId("value-title")).toHaveTextContent("1");
  });
});
