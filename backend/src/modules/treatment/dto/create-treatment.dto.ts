
import { z } from "zod";

export const createTreatmentSchema = z
  .object({
    medicineName: z
      .string()
      .trim()
      .min(1, "Medicine name is required")
      .max(150, "Medicine name must be at most 150 characters"),

    dosage: z.coerce
      .number()
      .positive("Dosage must be greater than zero")
      .finite("Dosage must be a valid number"),

    dosageUnit: z.enum([
      "MILLILITER",
      "LITER",
      "GRAM",
      "KILOGRAM",
      "TABLET",
      "CAPSULE",
      "DROP",
      "SPOON",
      "OTHER",
    ]),

    startDate: z.coerce.date(),

    endDate: z.coerce.date().nullable().optional(),

    status: z
      .enum(["IN_PROGRESS", "COMPLETED", "STOPPED"])
      .optional(),

    notes: z
      .string()
      .trim()
      .max(1000, "Notes must be at most 1000 characters")
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (
      data.endDate &&
      data.endDate < data.startDate
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date cannot be before start date",
      });
    }
  });

export type CreateTreatmentDto = z.infer<
  typeof createTreatmentSchema
>;
