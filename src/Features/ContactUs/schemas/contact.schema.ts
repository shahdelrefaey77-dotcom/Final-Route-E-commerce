import { z } from "zod";

export const ContactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),

  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email address"),

  subject: z
    .string()
    .nonempty("Please select a subject"),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .nonempty("Message is required"),
});

export type ContactFormValues = z.infer<typeof ContactSchema>;