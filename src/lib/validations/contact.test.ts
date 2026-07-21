import { contactSchema, type Email } from "@/lib/validations/contact";

describe("contactSchema", () => {
  it("accepts a valid payload and brands email", () => {
    const result = contactSchema.safeParse({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Hello — this is a demo contact message.",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      const email: Email = result.data.email;
      expect(email).toBe("ada@example.com");
    }
  });

  it("rejects short name, bad email, and short message", () => {
    const result = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      message: "Too short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.flatten().fieldErrors;
      expect(fields.name).toBeDefined();
      expect(fields.email).toBeDefined();
      expect(fields.message).toBeDefined();
    }
  });
});
