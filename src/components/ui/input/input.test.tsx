import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";

import { Input } from "@/components/ui/input/input";

describe("Input", () => {
  it("renders with an accessible name via label association", () => {
    render(
      <div>
        <label htmlFor="email">Email</label>
        <Input id="email" name="email" type="email" />
      </div>,
    );

    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <main>
        <label htmlFor="name">Name</label>
        <Input id="name" name="name" />
      </main>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
