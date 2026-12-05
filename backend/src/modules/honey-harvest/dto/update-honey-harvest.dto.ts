
import { z } from "zod";

export const updateHoneyHarvestSchema = z
  .object({
    amount: z.coerce
      .number()
      .positive("Amount must be greater than zero")
      .finite("Amount must be a valid number")
      .optional(),

    unit: z
      .enum([
        "KILOGRAM",
        "GRAM",
      ])
      .optional(),

    harvestDate: z.coerce.date().optional(),

    notes: z
      .string()
      .trim()
      .max(1000, "Notes must be at most 1000 characters")
      .optional(),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (Object.keys(data).length === 0) {
      ctx.addIssue({
        code: "custom",
        path: [],
        message: "At least one field must be provided",
      });
    }
  });

export type UpdateHoneyHarvestDto = z.infer<
  typeof updateHoneyHarvestSchema
>;
