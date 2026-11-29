import "server-only"

import { getTransporter } from "./transporter"
import type { SendEmailOptions, SendEmailResult } from "./email.types"
import { NodemailerError } from "nodemailer"

export const sendEmail = async (
  options: SendEmailOptions
): Promise<SendEmailResult> => {
  let verified = false

  try {
    verified = await getTransporter().verify()
    console.log("Server is ready to take our messages")
  } catch (err) {
    console.error("Verification failed:", err)
  }

  if (!verified)
    return {
      success: false,
      error: "Verification failed",
    }

  try {
    const info = await getTransporter().sendMail({
      from: process.env.EMAIL_FROM,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
      replyTo: options.replyTo,
    })

    return {
      success: true,
      messageId: info.messageId,
    }
  } catch (error: unknown) {
    const sendError = error as NodemailerError

    switch (sendError.code) {
      case "ECONNECTION":
      case "ETIMEDOUT":
        console.error("Network error - retry later:", sendError.message)
        break
      case "EAUTH":
        console.error("Authentication failed:", sendError.message)
        break
      case "EENVELOPE":
        // err.rejected is only present when every recipient was refused
        console.error(
          "Invalid envelope:",
          sendError.message,
          sendError.rejected || []
        )
        break
      default:
        console.error("Send failed:", sendError.message)
    }

    return {
      success: false,
      error: "Unable to send email",
    }
  }
}
