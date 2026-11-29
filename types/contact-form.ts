export type ContactFormResponse =
  | {
      status: number
      success: true
      message: string
    }
  | {
      status: number
      success: false
      message: string
      errors?: Record<string, string[]>
      code?: string
    }
