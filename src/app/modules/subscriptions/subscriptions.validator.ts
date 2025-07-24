import { z } from "zod";
import { SubscriptionStatus } from "@prisma/client";

const createSubscriptionZodSchema = z.object({
  body: z.object({
    userId: z.string().uuid({ message: "Invalid user ID" }),
    planId: z.string().uuid({ message: "Invalid plan ID" }),
    status: z.nativeEnum(SubscriptionStatus),
    startDate: z.string().datetime({ message: "Invalid start date" }),
    nextBillingDate: z.string().datetime({ message: "Invalid billing date" }),
    paymentGatewayId: z.string().optional(),
    isActive: z.boolean().optional(),
    isDeleted: z.boolean().optional(),
  }),
});

const updateSubscriptionZodSchema = z.object({
  body: z.object({
    status: z.nativeEnum(SubscriptionStatus).optional(),
    startDate: z.string().datetime().optional(),
    nextBillingDate: z.string().datetime().optional(),
    paymentGatewayId: z.string().optional(),
    isActive: z.boolean().optional(),
    isDeleted: z.boolean().optional(),
  }),
});

export const SubscriptionValidation = {
  createSubscriptionZodSchema,
  updateSubscriptionZodSchema,
};
