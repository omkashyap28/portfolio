"use client"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "../ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import {
  ContactFormSchema,
  type ContactFormSchemaType,
} from "@/schema/contact-form-schema"
import { handleContactForm } from "@/app/actions/form-actions/contact"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Spinner } from "../ui/spinner"
import { toast } from "../ui/toast"

const contactTypes = [
  {
    label: "Who you are",
    value: "",
  },
  {
    label: "Hiring Recuiter",
    value: "hr",
  },
  {
    label: "Freelancer",
    value: "freelancer",
  },
  {
    label: "Collaborator",
    value: "collaborator",
  },
  {
    label: "Other",
    value: "other",
  },
]

export const ContactForm = () => {
  const {
    handleSubmit,
    control,
    setError,
    reset,
    formState: { isSubmitting, isValid },
  } = useForm<ContactFormSchemaType>({
    resolver: zodResolver(ContactFormSchema),
    mode: "all",
    defaultValues: {
      type: "",
      name: "",
      email: "",
      phone: "",
      message: "",
      website: "",
    },
  })

  const onSubmit = async (data: ContactFormSchemaType) => {
    const response = await handleContactForm(data)

    if (!response.success) {
      toast.add({
        type: "error",
        title: "Submittion Failed",
        description: "Fail to submit your form. Please try again!",
      })

      if (response.errors) {
        Object.entries(response.errors).forEach(([field, messages]) => {
          if (messages?.length) {
            setError(field as keyof ContactFormSchemaType, {
              type: "server",
              message: messages[0],
            })
          }
        })
      }

      throw new Error("Fail to submit form. Please try again after sometime.")
    }

    toast.add({
      type: "success",
      title: "Form submited successfully",
      description: "Thanks for showing interest. I will back to you soon.",
    })

    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="pointer-events-auto mt-7 rounded-lg border bg-card/50 px-4 py-6 shadow-sm sm:px-6 sm:py-8"
    >
      <FieldSet>
        <FieldLegend className="mb-1 text-xl">Send a message</FieldLegend>
        <FieldDescription>
          Fields mark with <span className="text-base text-destructive">*</span>{" "}
          are required to submit form.
        </FieldDescription>
        <FieldGroup className="gap-5">
          <Controller
            control={control}
            name="type"
            rules={{ required: "Please select who you are" }}
            render={({ field, fieldState }) => (
              <Field
                aria-invalid={fieldState.invalid}
                data-invalid={fieldState.invalid}
              >
                <FieldLabel htmlFor="contact-type">
                  Who are you
                  <span className="text-base text-destructive" aria-hidden>
                    *
                  </span>
                </FieldLabel>
                <Select
                  items={contactTypes}
                  onValueChange={field.onChange}
                  value={field.value}
                  aria-invalid={fieldState.invalid}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {contactTypes.map(({ label, value }) => (
                        <SelectItem key={value} value={value} disabled={!value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {fieldState.error?.message && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
              </Field>
            )}
          />

          <Controller
            name="name"
            control={control}
            rules={{
              required: "Please enter your name",
              min: {
                value: 1,
                message: "Name must be greater than 1 character",
              },
              max: {
                value: 100,
                message: "Name must be less than 100 characters",
              },
            }}
            render={({ field, fieldState }) => (
              <Field
                aria-invalid={fieldState.invalid}
                data-invalid={fieldState.invalid}
              >
                <FieldLabel htmlFor="contact-name">
                  Name
                  <span className="text-base text-destructive" aria-hidden>
                    *
                  </span>
                </FieldLabel>
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={fieldState.invalid}
                  {...field}
                />
                {fieldState.error?.message && (
                  <FieldError>{fieldState.error?.message}</FieldError>
                )}
              </Field>
            )}
          />

          <Controller
            name="email"
            control={control}
            rules={{
              required: "Please enter your email",
            }}
            render={({ field, fieldState }) => (
              <Field
                aria-invalid={fieldState.invalid}
                data-invalid={fieldState.invalid}
              >
                <FieldLabel htmlFor="contact-email">
                  Email
                  <span className="text-base text-destructive" aria-hidden>
                    *
                  </span>
                </FieldLabel>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={fieldState.invalid}
                  {...field}
                />
                {fieldState.error?.message && (
                  <FieldError>{fieldState.error?.message}</FieldError>
                )}
              </Field>
            )}
          />

          <Controller
            name="phone"
            control={control}
            rules={{
              required: false,
              min: {
                value: 10,
                message: "Invalid phone number",
              },
              max: {
                value: 10,
                message: "Invalid phone number",
              },
              pattern: /^\d{10}$/,
            }}
            render={({ field, fieldState }) => (
              <Field
                aria-invalid={fieldState.invalid}
                data-invalid={fieldState.invalid}
              >
                <FieldLabel htmlFor="contact-phone">
                  Phone number{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="contact-phone"
                    type="tel"
                    placeholder="1234567890"
                    autoComplete="tel"
                    aria-invalid={fieldState.invalid}
                    {...field}
                  />
                  <InputGroupAddon>+91</InputGroupAddon>
                </InputGroup>
                {fieldState.error?.message && (
                  <FieldError>{fieldState.error?.message}</FieldError>
                )}
              </Field>
            )}
          />

          <Controller
            name="message"
            control={control}
            rules={{
              required: "Please enter your message",
              min: {
                value: 10,
                message: "Message must be minimum 10 character long",
              },
              max: {
                value: 250,
                message: "Message must be minimum 250 character long",
              },
            }}
            render={({ field, fieldState }) => (
              <Field
                className="sm:col-span-2"
                aria-invalid={fieldState.invalid}
                data-invalid={fieldState.invalid}
              >
                <FieldLabel htmlFor="contact-message">
                  Message
                  <span className="text-base text-destructive" aria-hidden>
                    *
                  </span>
                </FieldLabel>
                <Textarea
                  id="contact-message"
                  placeholder="Tell me a little about what you have in mind..."
                  rows={6}
                  aria-invalid={fieldState.invalid}
                  {...field}
                />
                {fieldState.error?.message && (
                  <FieldError>{fieldState.error?.message}</FieldError>
                )}
              </Field>
            )}
          />

          <Controller
            name="website"
            control={control}
            render={({ field }) => (
              <input
                type="text"
                aria-hidden
                tabIndex={-1}
                autoComplete="off"
                className="absolute -z-99999 hidden"
                {...field}
              />
            )}
          />

          <Field className="mt-5">
            <Button
              type="submit"
              className="pointer-events-auto w-full!"
              disabled={isSubmitting || !isValid}
              aria-label="Submit contact form"
            >
              {isSubmitting && <Spinner />}
              Send message
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  )
}
