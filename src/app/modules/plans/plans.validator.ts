import { z } from "zod";

const createPlanZodSchema = z.object({
  body: z.object({
    name: z.string().nonempty("Name is required"),
    price: z.number().int().positive("Price must be positive"),
    interval: z.string().nonempty("Interval is required"),
    description: z.string().optional(),
    isActive: z.boolean().optional(),
    isDeleted: z.boolean().optional(),
  }),
});

const updatePlanZodSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    price: z.number().int().positive().optional(),
    interval: z.string().optional(),
    description: z.string().optional(),
    isActive: z.boolean().optional(),
    isDeleted: z.boolean().optional(),
  }),
});

export const PlanValidation = {
  createPlanZodSchema,
  updatePlanZodSchema,
};
