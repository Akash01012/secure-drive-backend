import fs from "fs";
import path from "path";

export function ensureFolder(owner) {
  const dir = path.join("uploads", owner);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function getUniqueFilename(dir, originalName) {
  const ext = path.extname(originalName);
  const base = path.basename(originalName, ext);

  let counter = 0;
  let filename = originalName;

  while (fs.existsSync(path.join(dir, filename))) {
    counter++;
    filename = `${base} (${counter})${ext}`;
  }

  return filename;
}

export function storeFile(file, owner) {
  const dir = ensureFolder(owner);

  const storedName = getUniqueFilename(dir, file.originalname);
  const targetPath = path.join(dir, storedName);

  fs.renameSync(file.path, targetPath);

  // ✅ RETURN BOTH (BUT AS STRINGS)
  return {
    storedName,
    path: targetPath
  };
}
