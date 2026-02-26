import z from "zod";

export const shippingAdressSchema=z.object({
    details:z
    .string()
      .trim()
    .nonempty("Address is required")
    .min(1,"Address must be at least 10 characters long")
    .max(200,"Address must be at most 200 characters long"),

    phone: z
     .string()
     .trim()
    .nonempty("Phone number is required")
    .regex(/^(\+2)?01[0125][0-9]{8}$/,"Invalid Egyptian phone number"),

    city:z
     .string()
    .nonempty("City is required")
     .min(2,"Address must be at least 2 characters long")
    .max(50,"Address must be at most 50 characters long"),
});

export type shippingAdressValues =z.infer<typeof shippingAdressSchema>

