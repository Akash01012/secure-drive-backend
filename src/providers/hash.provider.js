import crypto from "crypto";

export const generateHash = buffer =>
  crypto.createHash("sha256").update(buffer).digest("hex");
