import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

export function uploadToCloudinary(buffer, owner) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `secure-drive/${owner}`,
        resource_type: "auto"
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
}
