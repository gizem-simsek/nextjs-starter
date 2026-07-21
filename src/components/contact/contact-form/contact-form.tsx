"use client";

import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { submitContact } from "@/app/contact/actions";
import {
  isContactFailure,
  isContactSuccess,
} from "@/app/contact/contact-result";
import { Button } from "@/components/ui/button/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form/form";
import { Input } from "@/components/ui/input/input";
import { Textarea } from "@/components/ui/textarea/textarea";
import { assertNever } from "@/lib/types";
import { contactSchema, type ContactInput } from "@/lib/validations/contact";

const defaultValues: ContactInput = { name: "", email: "", message: "" };

export function ContactForm() {
  const form = useForm<ContactInput>({
    resolver: standardSchemaResolver(contactSchema),
    defaultValues,
    mode: "onTouched",
  });

  async function onSubmit(values: ContactInput) {
    const result = await submitContact(values);

    if (isContactSuccess(result)) {
      toast.success(result.message);
      form.reset(defaultValues);
      return;
    }

    if (isContactFailure(result)) {
      // Map any server-side field errors back onto the form.
      if (result.fieldErrors) {
        for (const [field, messages] of Object.entries(result.fieldErrors)) {
          const message = messages?.[0];
          if (message) {
            form.setError(field as keyof ContactInput, {
              type: "server",
              message,
            });
          }
        }
      }

      toast.error(result.message);
      return;
    }

    assertNever(result);
  }

  const { isSubmitting } = form.formState;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full max-w-md flex-col gap-5 text-left"
        noValidate
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input autoComplete="name" disabled={isSubmitting} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  autoComplete="email"
                  disabled={isSubmitting}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea rows={5} disabled={isSubmitting} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Submitting…" : "Submit example"}
        </Button>
      </form>
    </Form>
  );
}
