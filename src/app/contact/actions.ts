"use server";

import type { ContactResult } from "@/app/contact/contact-result";
import {
  contactSchema,
  type ContactData,
  type ContactInput,
} from "@/lib/validations/contact";

export type { ContactResult } from "@/app/contact/contact-result";

export async function submitContact(
  input: ContactInput,
): Promise<ContactResult> {
  // Never trust the client: re-validate on the server even though
  // React Hook Form already validated with the same schema.
  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the errors below.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data: ContactData = parsed.data;

  // Demo only — no mail provider. Swap in Resend/Postmark/etc. when ready.
  // `data.email` is branded `Email` after a successful parse.
  console.info("[contact demo]", {
    name: data.name,
    email: data.email,
    messageLength: data.message.length,
  });

  return {
    ok: true,
    message: "Example submitted successfully. No message was delivered.",
  };
}
