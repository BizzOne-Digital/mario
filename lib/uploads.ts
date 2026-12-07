import { randomBytes } from "crypto";
import { connectDb } from "@/lib/db";
import { StoredUpload } from "@/models";

/**
 * Serverless-safe image storage. Files are stored as binary in MongoDB
 * (collection StoredUpload) and served through /api/uploads/[folder]/[filename].
 * Nothing is ever written to the local disk.
 */

export const UPLOAD_FOLDERS = ["products", "gallery", "pages", "misc"] as const;
export type UploadFolder = (typeof UPLOAD_FOLDERS)[number];

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
export const UPLOAD_URL_PREFIX = "/api/uploads/";
export const PLACEHOLDER_IMAGE = "/images/placeholder.svg";

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export function isUploadFolder(value: unknown): value is UploadFolder {
  return typeof value === "string" && (UPLOAD_FOLDERS as readonly string[]).includes(value);
}

/** Verify the file bytes really are the image type the browser claimed. */
function matchesSignature(buf: Buffer, mime: string): boolean {
  switch (mime) {
    case "image/jpeg":
      return buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case "image/png":
      return buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case "image/gif":
      return buf.length > 6 && ["GIF87a", "GIF89a"].includes(buf.subarray(0, 6).toString("ascii"));
    case "image/webp":
      return (
        buf.length > 12 &&
        buf.subarray(0, 4).toString("ascii") === "RIFF" &&
        buf.subarray(8, 12).toString("ascii") === "WEBP"
      );
    default:
      return false;
  }
}

// autoIndex is off in production, so make sure the unique (folder, filename) index exists.
let indexesReady: Promise<unknown> | null = null;
function ensureIndexes() {
  if (!indexesReady) {
    indexesReady = StoredUpload.createIndexes().catch((err: unknown) => {
      indexesReady = null;
      console.warn("[uploads] index creation failed", err);
    });
  }
  return indexesReady;
}

export interface SavedUpload {
  url: string;
  filename: string;
  size: number;
  folder: UploadFolder;
  mimeType: string;
}

export async function saveUpload(input: {
  buffer: Buffer;
  mimeType: string;
  folder: string;
}): Promise<SavedUpload> {
  if (!isUploadFolder(input.folder)) {
    throw new Error("Invalid upload folder.");
  }
  const mimeType = input.mimeType.toLowerCase();
  const ext = MIME_TO_EXT[mimeType];
  if (!ext) {
    throw new Error("Only JPEG, PNG, WebP, and GIF images are allowed.");
  }
  if (input.buffer.length === 0) {
    throw new Error("The file is empty.");
  }
  if (input.buffer.length > MAX_UPLOAD_BYTES) {
    throw new Error("File is too large. Maximum size is 8MB.");
  }
  if (!matchesSignature(input.buffer, mimeType)) {
    throw new Error("File content does not match the selected image type.");
  }

  const filename = `${Date.now()}-${randomBytes(6).toString("hex")}.${ext}`;
  await connectDb();
  await ensureIndexes();
  await StoredUpload.create({
    folder: input.folder,
    filename,
    mimeType,
    size: input.buffer.length,
    data: input.buffer,
  });

  return {
    url: `${UPLOAD_URL_PREFIX}${input.folder}/${filename}`,
    filename,
    size: input.buffer.length,
    folder: input.folder,
    mimeType,
  };
}

/** Parses "/api/uploads/<folder>/<filename>" into its parts, or null if it is not one. */
export function parseUploadUrl(url: string): { folder: UploadFolder; filename: string } | null {
  if (typeof url !== "string" || !url.startsWith(UPLOAD_URL_PREFIX)) return null;
  const parts = url.slice(UPLOAD_URL_PREFIX.length).split("?")[0].split("/");
  if (parts.length !== 2) return null;
  const [folder, filename] = parts;
  if (!isUploadFolder(folder) || !isSafeFilename(filename)) return null;
  return { folder, filename };
}

export function isSafeFilename(filename: string): boolean {
  return /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(filename) && !filename.includes("..");
}

/** Deletes the stored binary if the URL points at /api/uploads/**. Returns true if a document was removed. */
export async function deleteUploadByUrl(url: string | undefined | null): Promise<boolean> {
  if (!url) return false;
  const parsed = parseUploadUrl(url);
  if (!parsed) return false;
  await connectDb();
  const result = await StoredUpload.deleteOne(parsed);
  return result.deletedCount > 0;
}

/** Legacy "/uploads/..." files lived on local disk and no longer exist after deploy. */
export function isLegacyUploadUrl(url: unknown): boolean {
  return typeof url === "string" && url.startsWith("/uploads/");
}

export function safeImageUrl<T>(url: T): T | string {
  return isLegacyUploadUrl(url) ? PLACEHOLDER_IMAGE : url;
}
