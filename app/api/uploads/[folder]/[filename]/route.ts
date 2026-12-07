import { connectDb } from "@/lib/db";
import { isSafeFilename, isUploadFolder } from "@/lib/uploads";
import { StoredUpload } from "@/models";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ folder: string; filename: string }> },
) {
  const { folder, filename } = await params;

  if (!isUploadFolder(folder) || !isSafeFilename(filename)) {
    return new Response("Not found", { status: 404 });
  }

  await connectDb();
  const doc = await StoredUpload.findOne({ folder, filename }).lean<{
    data: Buffer | { buffer: Uint8Array };
    mimeType: string;
  }>();
  if (!doc) return new Response("Not found", { status: 404 });

  // Mongoose lean() returns a BSON Binary for Buffer fields; normalise to Buffer.
  const raw: unknown = doc.data;
  const body = Buffer.isBuffer(raw) ? raw : Buffer.from((raw as { buffer: Uint8Array }).buffer);

  return new Response(new Uint8Array(body), {
    status: 200,
    headers: {
      "Content-Type": doc.mimeType,
      "Content-Length": String(body.length),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
