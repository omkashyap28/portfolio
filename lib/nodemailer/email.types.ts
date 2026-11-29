export interface SendEmailOptions {
  to: string
  subject: string
  text: string
  html: string
  replyTo?: string
}

export interface SendEmailResult {
  success: boolean
  messageId?: string
  error?: string
}
