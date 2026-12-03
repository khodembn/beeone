import { z } from "zod";

export const createFeedingSchema = z
  .object({
    feedType: z.enum([
      "SUGAR_SYRUP",
      "HONEY",
      "SWEET_DOUGH",
      "PROTEIN_PATTY",
      "POLLEN",
      "WATER",
      "SUPPLEMENT",
      "OTHER",
    ]),

    customFeedType: z
      .string()
      .trim()
      .min(1, "Custom feed type cannot be empty")
      .max(100, "Custom feed type must be at most 100 characters")
      .optional(),

    amount: z.coerce
      .number()
      .finite()
      .positive("Amount must be greater than zero")
      .max(99999999.99, "Amount is too large")
      .refine(
        (value) => Number(value.toFixed(2)) === value,
        "Amount must have at most 2 decimal places"
      ),

    unit: z.enum([
      "LITER",
      "MILLILITER",
      "KILOGRAM",
      "GRAM",
    ]),

    notes: z
      .string()
      .trim()
      .max(1000, "Notes must be at most 1000 characters")
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.feedType === "OTHER" && !data.customFeedType) {
      ctx.addIssue({
        code: "custom",
        path: ["customFeedType"],
        message:
          "Custom feed type is required when feedType is OTHER",
      });
    }

    if (
      data.feedType !== "OTHER" &&
      data.customFeedType !== undefined
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["customFeedType"],
        message:
          "Custom feed type is only allowed when feedType is OTHER",
      });
    }
  });

export type CreateFeedingDto = z.infer<
  typeof createFeedingSchema
>;