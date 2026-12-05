
import { z } from "zod";

export const updateTreatmentSchema = z
  .object({
    medicineName: z
      .string()
      .trim()
      .min(1, "Medicine name cannot be empty")
      .max(150, "Medicine name must be at most 150 characters")
      .optional(),

    dosage: z.coerce
      .number()
      .positive("Dosage must be greater than zero")
      .finite("Dosage must be a valid number")
      .optional(),

    dosageUnit: z
      .enum([
        "MILLILITER",
        "LITER",
        "GRAM",
        "KILOGRAM",
        "TABLET",
        "CAPSULE",
        "DROP",
        "SPOON",
        "OTHER",
      ])
      .optional(),

    startDate: z.coerce.date().optional(),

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
  .strict()
  .superRefine((data, ctx) => {
    if (Object.keys(data).length === 0) {
      ctx.addIssue({
        code: "custom",
        path: [],
        message: "At least one field must be provided",
      });
    }

    if (
      data.startDate &&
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

export type UpdateTreatmentDto = z.infer<
  typeof updateTreatmentSchema
>;
