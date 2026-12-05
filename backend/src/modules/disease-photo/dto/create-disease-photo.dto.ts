
import { z } from "zod";

export const createDiseasePhotoSchema = z.object({

  caption: z
    .string()
    .trim()
    .max(500, "Caption must not exceed 500 characters")
    .optional(),

});

export type CreateDiseasePhotoDto = z.infer<
  typeof createDiseasePhotoSchema
>;
