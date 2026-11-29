import * as z from "zod"

export const ContactFormSchema = z
  .object({
    type: z
      .string()
      .min(1, { error: "Please select who you are" })
      .refine(
        (value) =>
          ["hr", "collaborator", "freelancer", "other"].includes(value),
        { error: "Please select a valid option" }
      ),
    name: z
      .string({
        error: "Name is required",
      })
      .trim()
      .min(2, { error: "Name must contains more than 2 character" })
      .max(100, { error: "Name must contains less than 100 characters" }),
    email: z
      .email({ error: "Invalid email address" })
      .min(3, {
        error: "Email must contains more than 3 characters",
      })
      .max(254, {
        error: "Email must contains less than 254 characters",
      }),
    phone: z
      .string()
      .refine((value) => value === "" || /^\d{10}$/.test(value), {
        error: "Phone number must contain exactly 10 digits",
      }),
    message: z
      .string({
        error: "Message is required",
      })
      .trim()
      .min(10, { error: "Message contains min 10 characters" })
      .max(250, { error: "Message contains max 250 characters" }),
    website: z.string().trim(),
  })
  .strict()

export type ContactFormSchemaType = z.infer<typeof ContactFormSchema>
