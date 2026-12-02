import { cacheDel } from "@/lib/redis";

export async function invalidateArticleCache() {
  const keys = [
    "articles:all:all:20:false:false:",
    "articles:all:all:8:false:false:",
    "articles:all:all:5:true:false:",
  ];
  for (const k of keys) {
    await cacheDel(k);
  }
}
