import { z } from "zod";

import type { Prettify } from "@/lib/types";

/**
 * Opaque email — only construct via this schema (or `brandAs` after a trust boundary).
 * Form defaults stay plain strings through `z.input` (`ContactInput`).
 */
export const emailSchema = z
  .email({ error: "Enter a valid email address." })
  .brand<"Email">();

export type Email = z.infer<typeof emailSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Name must be at least 2 characters." })
    .max(80, { error: "Name must be at most 80 characters." }),
  email: emailSchema,
  message: z
    .string()
    .trim()
    .min(10, { error: "Message must be at least 10 characters." })
    .max(2000, { error: "Message must be at most 2000 characters." }),
});

/** Client / form values (unbranded email string is allowed before parse). */
export type ContactInput = z.input<typeof contactSchema>;

/** Server-trusted payload after `safeParse` / `parse` (branded `Email`). */
export type ContactData = Prettify<z.output<typeof contactSchema>>;
