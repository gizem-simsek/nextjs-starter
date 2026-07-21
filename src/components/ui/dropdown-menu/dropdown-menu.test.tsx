import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu";

async function openMenu(triggerName = "Open menu") {
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: triggerName }));
  return user;
}

describe("DropdownMenu", () => {
  it("opens on trigger click and shows items", async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    await openMenu();

    const menu = screen.getByRole("menu");
    expect(menu).toBeInTheDocument();
    expect(
      within(menu).getByRole("menuitem", { name: "Profile" }),
    ).toBeInTheDocument();
    expect(
      within(menu).getByRole("menuitem", { name: "Settings" }),
    ).toBeInTheDocument();
  });

  it("calls onSelect when an item is chosen", async () => {
    const onSelect = jest.fn();

    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={onSelect}>Profile</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    const user = await openMenu();
    await user.click(screen.getByRole("menuitem", { name: "Profile" }));

    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("applies destructive and inset item attributes", async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem inset>Inset item</DropdownMenuItem>
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    await openMenu();

    expect(
      screen.getByRole("menuitem", { name: "Inset item" }),
    ).toHaveAttribute("data-inset", "true");
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveAttribute(
      "data-variant",
      "destructive",
    );
  });

  it("renders label, separator, and shortcut", async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              Save
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    await openMenu();

    expect(screen.getByText("Account")).toHaveAttribute(
      "data-slot",
      "dropdown-menu-label",
    );
    expect(screen.getByRole("separator")).toHaveAttribute(
      "data-slot",
      "dropdown-menu-separator",
    );
    expect(screen.getByText("⌘S")).toHaveAttribute(
      "data-slot",
      "dropdown-menu-shortcut",
    );
  });

  it("toggles checkbox items", async () => {
    const onCheckedChange = jest.fn();

    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem
            checked={false}
            onCheckedChange={onCheckedChange}
          >
            Show sidebar
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    const user = await openMenu();
    const checkboxItem = screen.getByRole("menuitemcheckbox", {
      name: "Show sidebar",
    });

    expect(checkboxItem).toHaveAttribute("aria-checked", "false");
    await user.click(checkboxItem);

    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("selects radio items within a group", async () => {
    const onValueChange = jest.fn();

    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value="light" onValueChange={onValueChange}>
            <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    const user = await openMenu();

    expect(
      screen.getByRole("menuitemradio", { name: "Light" }),
    ).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menuitemradio", { name: "Dark" })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await user.click(screen.getByRole("menuitemradio", { name: "Dark" }));

    expect(onValueChange).toHaveBeenCalledWith("dark");
  });

  it("opens a submenu from the sub trigger", async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Nested action</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    const user = await openMenu();
    await user.hover(screen.getByRole("menuitem", { name: "More" }));

    expect(
      await screen.findByRole("menuitem", { name: "Nested action" }),
    ).toBeInTheDocument();
  });

  it("has no accessibility violations while open", async () => {
    // Radix portals the menu to document.body, so scan baseElement
    // (the whole document) rather than the render container.
    const { baseElement } = render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuCheckboxItem checked>
            Show sidebar
          </DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup value="light">
            <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    await openMenu();
    expect(screen.getByRole("menu")).toBeInTheDocument();

    // `region` is a page-level rule; the portaled menu intentionally lives
    // outside any landmark, so it's noise for an isolated component scan.
    const results = await axe(baseElement, {
      rules: { region: { enabled: false } },
    });
    expect(results).toHaveNoViolations();
  });
});
