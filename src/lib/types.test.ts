import { assertNever, brandAs, type Brand, type Prettify } from "@/lib/types";

type Theme = "light" | "dark" | "system";

function themeLabel(theme: Theme): string {
  switch (theme) {
    case "light":
      return "Light";
    case "dark":
      return "Dark";
    case "system":
      return "System";
    default:
      return assertNever(theme);
  }
}

describe("assertNever", () => {
  it("covers every Theme branch", () => {
    expect(themeLabel("light")).toBe("Light");
    expect(themeLabel("dark")).toBe("Dark");
    expect(themeLabel("system")).toBe("System");
  });

  it("throws when forced with an impossible value", () => {
    expect(() => assertNever("oops" as never)).toThrow(/Unexpected value/);
  });
});

describe("Brand / Prettify", () => {
  it("brandAs tags a value without changing runtime shape", () => {
    type UserId = Brand<string, "UserId">;
    const id = brandAs<string, "UserId">("usr_1");

    expect(id).toBe("usr_1");
    const typed: UserId = id;
    expect(typed).toBe("usr_1");
  });

  it("Prettify keeps keys accessible", () => {
    type Raw = { a: string } & { b: number };
    type Flat = Prettify<Raw>;
    const value: Flat = { a: "x", b: 1 };

    expect(value).toEqual({ a: "x", b: 1 });
  });
});
