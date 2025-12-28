import express from "express";
import multer from "multer";
import {
  upload,
  listFolders,
  listFiles,
  download
} from "../controllers/file.controller.js";
import { asyncHandler } from "../middlewares/async.middleware.js";
import { uploadLimiter } from "../middlewares/rateLimit.middleware.js";

const router = express.Router();
const uploadMid = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }
});


router.post(
  "/upload",
  uploadLimiter,
  uploadMid.single("file"),
  asyncHandler(upload)
);

router.get("/folders", asyncHandler(listFolders));
router.get("/:owner", asyncHandler(listFiles));
router.get("/download/:id", asyncHandler(download));

export default router;
