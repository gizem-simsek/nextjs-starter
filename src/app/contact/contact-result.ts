import type { Prettify } from "@/lib/types";
import type { ContactInput } from "@/lib/validations/contact";

export type ContactResult = Prettify<
  | { ok: true; message: string }
  | {
      ok: false;
      message: string;
      fieldErrors?: Partial<Record<keyof ContactInput, string[]>>;
    }
>;

export function isContactSuccess(
  result: ContactResult,
): result is Extract<ContactResult, { ok: true }> {
  return result.ok;
}

export function isContactFailure(
  result: ContactResult,
): result is Extract<ContactResult, { ok: false }> {
  return !result.ok;
}
