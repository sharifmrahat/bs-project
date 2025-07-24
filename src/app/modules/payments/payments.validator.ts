import { z } from "zod";

const createPaymentZodSchema = z.object({
  body: z.object({
    subscriptionId: z.string().uuid(),
    amount: z.number().positive(),
    currency: z.string().min(1),
    status: z.enum(["SUCCESS", "FAILED", "PENDING"]),
  }),
});

const updatePaymentZodSchema = z.object({
  body: z
    .object({
      amount: z.number().positive().optional(),
      currency: z.string().min(1).optional(),
      status: z.enum(["SUCCESS", "FAILED", "PENDING"]).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field must be provided",
    }),
});

export const PaymentValidation = {
  createPaymentZodSchema,
  updatePaymentZodSchema,
};
