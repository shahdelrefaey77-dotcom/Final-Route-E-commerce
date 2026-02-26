import { z } from "zod";

export const SignupSchema = z.object({
  name: z
    .string()
    .nonempty ("Name is Required")
    .min(3, "Name must be at least 3 characters")
    .max(25, "Name cannot exceed 25 characters"),

  email: z.string().nonempty("Email is Required").pipe(z.email("Invalid email address")),

 phone: z
  .string()
  .trim()
  .regex(/^(\+2)?01[0125]\d{8}$/, "Only accept Egyptian phone number")
  .nonempty(" Phone Number is Required")
  .optional(),


  terms: z.boolean().refine((value) => value === true, {
    message: "You must accept the terms and conditions",
  }),

  password: z
    .string()
    .nonempty(" Password is Required")
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/\d/, "Password must contain at least one number")
    .regex(/[<>{}@$!%*?&]/, "Password must contain at least one special character"),

  rePassword: z
  .string()
  .min(8, "Password must be at least 8 characters")
  .nonempty("Confirm  Password is Required"),

}).refine((data) => data.password === data.rePassword, {
  error: "Passwords do not match",
  path: ["rePassword"],
});

export type SignupFormValues = z.infer<typeof SignupSchema>;
