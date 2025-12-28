import File from "../models/File.js";
import { generateHash } from "../providers/hash.provider.js";
import { uploadToCloudinary } from "../providers/cloudinary.provider.js";

export async function createFile(file, payload) {
  
  const hash = generateHash(file.buffer);

  
  const result = await uploadToCloudinary(file.buffer, payload.owner);

  return File.create({
    ...payload,

    originalName: file.originalname,

    // cloudinary public id
    storedName: result.public_id,

    // CDN url
    path: result.secure_url,

    mimeType: file.mimetype,
    size: file.size,
    hash
  });
}

