import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ContactForm } from "@/components/contact/contact-form/contact-form";
import { submitContact } from "@/app/contact/actions";

jest.mock("@/app/contact/actions", () => ({
  submitContact: jest.fn(),
}));

jest.mock("sonner", () => ({
  toast: { success: jest.fn(), error: jest.fn() },
}));

const submitContactMock = submitContact as jest.MockedFunction<
  typeof submitContact
>;

describe("ContactForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("keeps other field values when one field is invalid", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    // Too short — should block submit and surface an error.
    await user.type(screen.getByLabelText("Message"), "short");

    await user.click(screen.getByRole("button", { name: "Submit example" }));

    expect(
      await screen.findByText("Message must be at least 10 characters."),
    ).toBeInTheDocument();

    // The regression we are guarding against: sibling fields must not reset.
    expect(screen.getByLabelText("Name")).toHaveValue("Ada Lovelace");
    expect(screen.getByLabelText("Email")).toHaveValue("ada@example.com");

    // Client-side validation should short-circuit before the server call.
    expect(submitContactMock).not.toHaveBeenCalled();
  });

  it("submits valid data to the server action", async () => {
    submitContactMock.mockResolvedValue({ ok: true, message: "Thanks!" });
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(
      screen.getByLabelText("Message"),
      "Hello, this is a valid demo message.",
    );

    await user.click(screen.getByRole("button", { name: "Submit example" }));

    await waitFor(() => {
      expect(submitContactMock).toHaveBeenCalledWith({
        name: "Ada Lovelace",
        email: "ada@example.com",
        message: "Hello, this is a valid demo message.",
      });
    });
  });

  it("surfaces server-side field errors", async () => {
    submitContactMock.mockResolvedValue({
      ok: false,
      message: "Please fix the errors below.",
      fieldErrors: { email: ["Email is already registered."] },
    });
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(
      screen.getByLabelText("Message"),
      "Hello, this is a valid demo message.",
    );

    await user.click(screen.getByRole("button", { name: "Submit example" }));

    expect(
      await screen.findByText("Email is already registered."),
    ).toBeInTheDocument();
  });
});
