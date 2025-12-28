
import File from "../models/File.js";
import AccessLog from "../models/AccessLog.js";
import { createFile } from "../services/file.service.js";
import { success, error } from "../utils/response.js";
import axios from "axios";

export async function upload(req, res) {
  const { owner, email, expiresAt, isOneTime } = req.body;

  if (!req.file || !owner || !email)
    return error(res, "owner, email and file are required");

  const existing = await File.findOne({ owner });

  if (existing && existing.email !== email) {
    return error(
      res,
      `Folder "${owner}" already exists and belongs to another email`,
      409
    );
  }

  const file = await createFile(req.file, {
    owner,
    email,
    expiresAt,
    isOneTime: isOneTime === "true"
  });

  return success(res, file, "File uploaded");
}

export async function listFolders(req, res) {
  const folders = await File.aggregate([
    { $group: { _id: "$owner", count: { $sum: 1 } } }
  ]);
  return success(res, folders);
}

export async function listFiles(req, res) {
  const files = await File.find({ owner: req.params.owner });
  return success(res, files);
}

export async function download(req, res) {
  const file = await File.findById(req.params.id);
  if (!file) return error(res, "File not found", 404);

  if (file.expiresAt && new Date() > file.expiresAt)
    return error(res, "Link expired", 403);

  if (file.isOneTime && file.isUsed)
    return error(res, "One-time link already used", 403);

  await AccessLog.create({
    fileId: file._id,
    ip: req.ip,
    userAgent: req.headers["user-agent"]
  });

  file.downloadCount = (file.downloadCount || 0) + 1;

  if (file.isOneTime) {
    file.isUsed = true;
    file.expiresAt = new Date(Date.now() + 60 * 1000); // ⏳ TTL cleanup
  }

  await file.save();

  // 🔽 stream from Cloudinary to control filename
  const response = await axios.get(file.path, {
    responseType: "stream"
  });

  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${file.originalName}"`
  );
  res.setHeader("Content-Type", file.mimeType);

  response.data.pipe(res);
}
