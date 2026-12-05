
import multer from "multer";
import path from "path";
import fs from "fs";
import { randomUUID } from "node:crypto";

import { AppError } from "../utils/app-error.js";

// =====================================================
// UPLOAD DIRECTORY
// =====================================================

const uploadDirectory = path.resolve(
  process.cwd(),
  "uploads",
  "disease-photos"
);

// Create directory if it does not exist
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, {
    recursive: true,
  });
}

// =====================================================
// FILE STORAGE
// =====================================================

const storage = multer.diskStorage({

  destination: (_req, _file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (_req, file, cb) => {

    const extensions: Record<string, string> = {
      "image/jpeg": ".jpg",
      "image/png": ".png",
      "image/webp": ".webp",
    };

    const extension = extensions[file.mimetype];

    const filename = `${randomUUID()}${extension}`;

    cb(null, filename);
  },
});

// =====================================================
// FILE FILTER
// =====================================================

const fileFilter: multer.Options["fileFilter"] = (
  _req,
  file,
  cb
) => {

  const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(
      new AppError(
        "Only JPG, PNG and WEBP images are allowed",
        400
      )
    );
  }

  cb(null, true);
};

// =====================================================
// MULTER CONFIGURATION
// =====================================================

export const uploadDiseasePhoto = multer({

  storage,

  fileFilter,

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },

});
