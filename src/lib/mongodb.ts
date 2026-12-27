import { MongoClient, type Db } from "mongodb";

export type ClickDoc = {
  _id: string;
  count: number;
  updatedAt: Date;
};

// 개발 서버가 모듈을 다시 불러와도 연결이 계속 늘어나지 않도록 재사용한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

/** MONGODB_URI가 없으면 null을 반환한다. */
export function getDb(): Db | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo.mongoClient.db("linknamu");
}
