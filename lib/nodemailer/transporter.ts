import "server-only"

import nodemailer, { type Transporter } from "nodemailer"

let transporter: Transporter | null = null

export const getTransporter = (): Transporter => {
  const requiredEnv = [
    "SMTP_USER",
    "GOOGLE_REDIRECT_URI",
    "SMTP_GOOGLE_CLIENT_ID",
    "SMTP_GOOGLE_CLIENT_SECRET",
    "SMTP_GOOGLE_CLIENT_REFRESH_TOKEN",
  ] as const

  for (const key of requiredEnv) {
    if (!process.env[key]) {
      throw new Error(`Missing environment variable: ${key}`)
    }
  }

  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user: process.env.SMTP_USER,
      clientId: process.env.SMTP_GOOGLE_CLIENT_ID,
      clientSecret: process.env.SMTP_GOOGLE_CLIENT_SECRET,
      refreshToken: process.env.SMTP_GOOGLE_CLIENT_REFRESH_TOKEN,
    },

    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  })

  return transporter
}
