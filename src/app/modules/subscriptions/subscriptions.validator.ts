import { z } from "zod";
import { SubscriptionStatus } from "@prisma/client";

const updateSubscriptionZodSchema = z.object({
  body: z.object({
    status: z.nativeEnum(SubscriptionStatus).optional(),
    isActive: z.boolean().optional(),
    isDeleted: z.boolean().optional(),
  }),
});

export const SubscriptionValidation = {
  updateSubscriptionZodSchema,
};
