import { connectDb } from "@/lib/db";
import { jsonOk, requireAdminSession } from "@/lib/api";
import { PAGE_DEFAULTS } from "@/lib/page-defaults";
import { Page } from "@/models";

export async function GET() {
  const auth = await requireAdminSession();
  if ("response" in auth) return auth.response;

  await connectDb();
  // Make sure every editable page exists so it always shows up in the admin list.
  await Promise.all(
    Object.entries(PAGE_DEFAULTS).map(([slug, def]) =>
      Page.updateOne(
        { slug },
        { $setOnInsert: { slug, title: def.title, status: "published" } },
        { upsert: true },
      ),
    ),
  );
  const pages = await Page.find({ slug: { $in: Object.keys(PAGE_DEFAULTS) } })
    .sort({ slug: 1 })
    .lean();
  const legal = await Page.find({ slug: { $nin: Object.keys(PAGE_DEFAULTS) } })
    .sort({ slug: 1 })
    .lean();
  return jsonOk({ pages: [...pages, ...legal] });
}
