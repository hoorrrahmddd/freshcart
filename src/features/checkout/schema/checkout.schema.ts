import z from "zod";

export const shippingAddressSchema = z.object({
    details: z
    .string()
    .nonempty()
    .min(10, "Address must be at least 10 characters long")
    .max(200, "Address must be at most 200 characters long"),
    phone: z
    .string()
    .nonempty()
    .regex(/^(\+20)?[0-9]{10}[0-9]$/, "Invalid Egyptian phone number"),
    city: z
    .string()
    .nonempty()
    .min(2, "City must be at least 2 characters long")
    .max(50, "City must be at most 50 characters long")
});

export type ShippingAddressValues = z.infer<typeof shippingAddressSchema>;
