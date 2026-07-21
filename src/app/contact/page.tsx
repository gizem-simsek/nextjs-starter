import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form/contact-form";

export const metadata: Metadata = {
  title: "Form example",
  description: "A reference contact form using Zod and a Server Action.",
};

export default function ContactPage() {
  return (
    <main id="main" className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-md text-center">
          <p className="text-muted-foreground mb-4 text-xs font-medium tracking-[0.2em] uppercase">
            Reference implementation
          </p>
          <h1 className="font-heading text-foreground text-4xl tracking-tight sm:text-5xl">
            Contact form
          </h1>
          <p className="text-muted-foreground mt-4 text-base sm:text-lg">
            A validated Server Action example. Submissions are logged locally
            and are not delivered.
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
