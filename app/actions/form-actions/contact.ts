"use server"

import { createClient } from "@/lib/server"
import { normalizeContactData } from "@/utils/normalize-contact-form"
import {
  ContactFormSchema,
  ContactFormSchemaType,
} from "@/schema/contact-form-schema"
import { ContactFormResponse } from "@/types/contact-form"
import { treeifyError } from "zod"
import { sendEmail } from "@/lib/nodemailer/send-email"
import { contactNotificationUserTemplate } from "@/lib/nodemailer/templates/contact-response"

export const handleContactForm = async (
  formData: ContactFormSchemaType
): Promise<ContactFormResponse> => {
  try {
    const validSchema = ContactFormSchema.safeParse(formData)

    if (!validSchema.success) {
      const errors = treeifyError(validSchema.error)

      return {
        status: 400,
        success: false,
        message: "Please check your form details.",
        code: "VALIDATION_ERROR",
        errors: Object.fromEntries(
          Object.entries(errors.properties ?? {}).map(([field, value]) => [
            field,
            value?.errors ?? [],
          ])
        ),
      }
    }

    if (validSchema.data.website.trim().length > 0) {
      return {
        status: 400,
        success: false,
        message: "Invalid submission.",
        code: "SPAM_DETECTED",
      }
    }

    const client = await createClient()

    const payload = normalizeContactData(validSchema.data)

    const { error } = await client
      .from("contact_submissions")
      .insert(payload)
      .select("id")
      .single()

    if (error) {
      console.error("Database insetion failed", error)

      return {
        status: 500,
        success: false,
        message: "Unable to submit your form. Please try again",
        code: "DATABASE_ERROR",
      }
    }

    const userTemplate = contactNotificationUserTemplate(payload)

    await sendEmail({
      to: validSchema.data.email!,
      subject: userTemplate.subject,
      text: userTemplate.text,
      html: userTemplate.html,
      replyTo: process.env.EMAIL_FROM!,
    })

    return {
      status: 201,
      success: true,
      message: "Form submits successfully.",
    }
  } catch (error) {
    console.error("Unexpected contact form error:", error)

    return {
      status: 500,
      success: false,
      message: "Something went wrong. Please try again later.",
      code: "INTERNAL_ERROR",
    }
  }
}
