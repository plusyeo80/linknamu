import { connection } from "next/server";
import { profile } from "@/data/profile";
import { getDb, type ClickDoc } from "@/lib/mongodb";

/** 모든 링크의 클릭 수를 { [링크 id]: 횟수 } 형태로 한 번에 반환한다. */
export async function GET() {
  // 빌드할 때가 아니라 요청할 때마다 최신 값을 읽는다.
  await connection();

  try {
    const db = getDb();
    if (!db) {
      console.warn("MONGODB_URI가 없어 클릭 수를 읽지 못했습니다.");
      return Response.json({ error: "저장소가 설정되지 않았습니다." }, { status: 503 });
    }

    const ids = profile.links.map((link) => link.id);
    const docs = await db
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: ids } })
      .toArray();

    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
