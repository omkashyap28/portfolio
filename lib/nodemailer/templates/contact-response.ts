import { ContactFormSchemaType } from "@/schema/contact-form-schema"
import { escapeHtml } from "./utils"

export function contactNotificationUserTemplate(
  data: Omit<ContactFormSchemaType, "website">
) {
  const name = escapeHtml(data.name)
  const email = escapeHtml(data.email)
  const phone = escapeHtml(data.phone || "Not provided")
  const type = escapeHtml(data.type)
  const message = escapeHtml(data.message)

  return {
    subject: `Thanks for contacting us - we received your message`,

    text: `
Thank you for contacting us, ${data.name}!

I received your form and will get back to you as soon as possible.

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "Not provided"}
Type: ${data.type}

Message:
${data.message}
    `,

    html: `
      <div style="margin: 0; padding: 40px 16px; background-color: #f4f7fb; font-family: Arial, Helvetica, sans-serif; color: #1f2937;">
        <div style="max-width: 600px; margin: 0 auto; overflow: hidden; background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);">
          <div style="padding: 32px 16px; background-color: #172554; color: #ffffff;">
            <p style="margin: 0 0 12px; font-size: 13px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #bfdbfe;">Message received</p>
            <h1 style="margin: 0; font-size: 28px; line-height: 1.25; font-weight: 700;">Thank you for reaching out, ${name}!</h1>
          </div>

          <div style="padding: 32px 16px;">
            <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.7; color: #4b5563;">We have received your message and appreciate you taking the time to contact us. We will review it and get back to you as soon as possible.</p>

            <div style="padding: 22px 14px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
              <h2 style="margin: 0 0 16px; font-size: 17px; color: #172554;">Your contact details</h2>
              <p style="margin: 8px 0; font-size: 14px; line-height: 1.6;"><strong style="color: #374151;">Name:</strong> ${name}</p>
              <p style="margin: 8px 0; font-size: 14px; line-height: 1.6;"><strong style="color: #374151;">Email:</strong> ${email}</p>
              <p style="margin: 8px 0; font-size: 14px; line-height: 1.6;"><strong style="color: #374151;">Phone:</strong> ${phone}</p>
              <p style="margin: 8px 0; font-size: 14px; line-height: 1.6;"><strong style="color: #374151;">Type:</strong> ${type}</p>
            </div>

            <div style="margin-top: 14px; padding: 22px 24px; border-left: 4px solid #2563eb; background-color: #eff6ff; border-radius: 0 10px 10px 0;">
              <h2 style="margin: 0 0 10px; font-size: 17px; color: #172554;">Your message</h2>
              <p style="margin: 0; font-size: 14px; line-height: 1.7; white-space: pre-wrap; color: #4b5563;">${message}</p>
            </div>

            <p style="margin: 28px 0 0; font-size: 14px; line-height: 1.6; color: #6b7280;">If you have any additional details to share, simply reply to this email.</p>
          </div>

          <div style="padding: 20px 16px; border-top: 1px solid #e5e7eb; background-color: #f8fafc; text-align: center;">
            <p style="margin: 0; font-size: 12px; color: #9ca3af;">This is a confirmation that your contact form was submitted successfully.</p>
          </div>
        </div>
      </div>
    `,
  }
}
