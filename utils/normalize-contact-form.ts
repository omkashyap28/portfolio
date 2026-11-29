import type { ContactFormSchemaType } from "@/schema/contact-form-schema"

export const normalizeContactData = (
  data: ContactFormSchemaType
): Omit<ContactFormSchemaType, "website"> => {
  return {
    type: data.type,
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone?.trim(),
    message: data.message.trim(),
  }
}
