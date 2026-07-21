import {
  isSitePath,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_PATHS,
  siteUrlFor,
  type AbsolutePath,
  type SitePath,
} from "@/lib/site";

describe("site identity", () => {
  it("exposes a stable site name and description", () => {
    expect(SITE_NAME).toBe("Next.js Starter");
    expect(SITE_DESCRIPTION.length).toBeGreaterThan(0);
  });
});

describe("site paths", () => {
  it("exposes known routes as a const list", () => {
    const paths: readonly SitePath[] = SITE_PATHS;
    expect(paths).toEqual(["/", "/contact"]);
  });

  it("narrows with isSitePath", () => {
    expect(isSitePath("/contact")).toBe(true);
    expect(isSitePath("/missing")).toBe(false);
  });

  it("builds absolute URLs for AbsolutePath values", () => {
    const path: AbsolutePath = "/contact";
    expect(siteUrlFor(path)).toMatch(/\/contact$/);
  });
});
