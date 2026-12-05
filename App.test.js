import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders movie streaming app heading", () => {
  render(<App />);

  const heading = screen.getByText(/movie streaming app/i);

  expect(heading).toBeInTheDocument();
});