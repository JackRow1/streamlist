import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders StreamList heading", () => {
  render(<App />);
  const heading = screen.getByText(/my streamlist/i);
  expect(heading).toBeInTheDocument();
});
