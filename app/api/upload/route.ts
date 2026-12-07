import { connectDb } from "@/lib/db";
import { getClientIp, jsonError, jsonOk, requireAdminSession } from "@/lib/api";
import { deleteUploadByUrl, isUploadFolder, saveUpload } from "@/lib/uploads";
import { rateLimit } from "@/lib/rate-limit";
import { MediaAsset } from "@/models";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const auth = await requireAdminSession();
  if ("response" in auth) return auth.response;

  const limited = rateLimit(`upload:${getClientIp(request)}`, 30, 60_000);
  if (!limited.allowed) return jsonError("Too many upload requests", 429);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonError("Expected multipart form data", 400);
  }

  const file = formData.get("file");
  const folder = formData.get("folder");
  const alt = formData.get("alt");

  if (!(file instanceof File)) return jsonError("file is required", 400);
  if (!isUploadFolder(folder)) {
    return jsonError("folder must be one of: products, gallery, pages, misc", 400);
  }

  try {
    const saved = await saveUpload({
      buffer: Buffer.from(await file.arrayBuffer()),
      mimeType: file.type,
      folder,
    });

    // Library record only (metadata + URL). The binary lives in StoredUpload.
    await connectDb();
    const asset = await MediaAsset.create({
      url: saved.url,
      webpUrl: "",
      filename: saved.filename,
      mime: saved.mimeType,
      size: saved.size,
      alt: typeof alt === "string" ? alt.trim() : "",
      folder: saved.folder,
      usedBy: [],
    });

    return jsonOk(
      {
        success: true,
        url: saved.url,
        filename: saved.filename,
        size: saved.size,
        folder: saved.folder,
        asset: JSON.parse(JSON.stringify(asset)),
      },
      201,
    );
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Upload failed", 400);
  }
}

/** Remove a previously uploaded image: DELETE /api/upload?url=/api/uploads/<folder>/<file> */
export async function DELETE(request: Request) {
  const auth = await requireAdminSession();
  if ("response" in auth) return auth.response;

  const url = new URL(request.url).searchParams.get("url") ?? "";
  const deleted = await deleteUploadByUrl(url);
  if (deleted) {
    await connectDb();
    await MediaAsset.deleteMany({ url });
  }
  return jsonOk({ success: true, deleted });
}
