import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";

import { Button } from "@/components/ui/button/button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("applies the destructive variant", () => {
    render(<Button variant="destructive">Delete</Button>);
    expect(screen.getByRole("button", { name: "Delete" })).toHaveAttribute(
      "data-variant",
      "destructive",
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <main>
        <Button>Save</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="outline" size="icon" aria-label="Settings">
          ⚙
        </Button>
      </main>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
