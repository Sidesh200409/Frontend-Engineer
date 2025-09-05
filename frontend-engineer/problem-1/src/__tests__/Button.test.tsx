import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../components/Button";

it("renders and fires click", async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Hello</Button>);
  await user.click(screen.getByRole("button", { name: "Hello" }));
  expect(onClick).toHaveBeenCalled();
});

it("shows loading state", () => {
  render(<Button isLoading>Save</Button>);
  expect(screen.getByRole("button", { name: /loading/i })).toBeInTheDocument();
});
