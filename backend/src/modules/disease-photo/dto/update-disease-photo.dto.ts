
import { z } from "zod";

export const updateDiseasePhotoSchema = z.object({
  caption: z
    .string()
    .trim()
    .max(500, "Caption must not exceed 500 characters")
    .nullable()
    .optional(),
});

export type UpdateDiseasePhotoDto = z.infer<
  typeof updateDiseasePhotoSchema
>;
