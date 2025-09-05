import { render, screen } from "@testing-library/react";
import { Input } from "../components/Input";

it("associates label and input", () => {
  render(<Input label="Email" placeholder="e" />);
  const input = screen.getByLabelText("Email");
  expect(input).toBeInTheDocument();
});
