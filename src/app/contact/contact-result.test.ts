import {
  isContactFailure,
  isContactSuccess,
  type ContactResult,
} from "@/app/contact/contact-result";

describe("ContactResult guards", () => {
  it("narrows success", () => {
    const result: ContactResult = { ok: true, message: "Thanks!" };

    expect(isContactSuccess(result)).toBe(true);
    expect(isContactFailure(result)).toBe(false);

    if (isContactSuccess(result)) {
      expect(result.message).toBe("Thanks!");
    }
  });

  it("narrows failure with fieldErrors", () => {
    const result: ContactResult = {
      ok: false,
      message: "Fix fields",
      fieldErrors: { email: ["taken"] },
    };

    expect(isContactFailure(result)).toBe(true);

    if (isContactFailure(result)) {
      expect(result.fieldErrors?.email?.[0]).toBe("taken");
    }
  });
});
