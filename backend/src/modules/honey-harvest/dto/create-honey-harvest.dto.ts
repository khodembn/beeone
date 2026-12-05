
import { z } from "zod";

export const createHoneyHarvestSchema = z.object({
  amount: z.coerce
    .number()
    .positive("Amount must be greater than zero")
    .finite("Amount must be a valid number"),

  unit: z.enum([
    "KILOGRAM",
    "GRAM",
  ]),

  harvestDate: z.coerce.date(),

  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be at most 1000 characters")
    .optional(),
});

export type CreateHoneyHarvestDto = z.infer<
  typeof createHoneyHarvestSchema
>;
