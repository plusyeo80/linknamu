import { profile } from "@/data/profile";
import { getDb, type ClickDoc } from "@/lib/mongodb";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // 등록된 링크만 집계해 임의의 문서가 생기지 않게 한다.
  if (!profile.links.some((link) => link.id === id)) {
    return Response.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }

  try {
    const db = getDb();
    if (!db) {
      console.warn("MONGODB_URI가 없어 클릭을 저장하지 않았습니다.");
      return Response.json({ error: "저장소가 설정되지 않았습니다." }, { status: 503 });
    }

    const doc = await db.collection<ClickDoc>("clicks").findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ count: doc?.count ?? 0 });
  } catch (error) {
    console.error("클릭 저장 실패:", error);
    return Response.json({ error: "클릭을 저장하지 못했습니다." }, { status: 500 });
  }
}
