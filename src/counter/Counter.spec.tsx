import { render } from "@testing-library/react";
import { Counter } from "./Counter";
import userEvent from "@testing-library/user-event";

describe("Counter", () => {
  it("should render", () => {
    const { getByRole } = render(<Counter />);
    expect(
      getByRole("heading", { level: 2, name: "Counter" })
    ).toBeInTheDocument();
  });

  it("should increment counter when plus button is clicked", async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<Counter />);

    const count = getByRole("heading", { level: 3 });
    expect(count).toHaveTextContent("0");

    const button = getByRole("button", {
      name: "Increment",
    });
    await user.click(button);

    expect(count).toHaveTextContent("1");
  });

  // TODO: Test other behaviors
});
