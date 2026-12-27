"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
};

export default function LinkList({ links }: Props) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 응답 순서가 뒤바뀌어도 클릭 수가 줄어들지 않도록 더 큰 값을 남긴다.
  function mergeCounts(next: Record<string, number>) {
    setCounts((prev) => {
      const merged = { ...prev };
      for (const [id, count] of Object.entries(next)) {
        merged[id] = Math.max(merged[id] ?? 0, count);
      }
      return merged;
    });
  }

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/clicks", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(mergeCounts)
      .catch((error) => {
        if (!controller.signal.aborted) console.error("클릭 수 조회 실패:", error);
      });

    return () => controller.abort();
  }, []);

  // 집계에 실패해도 링크 이동에는 영향이 없도록 백그라운드로 보낸다.
  async function recordClick(id: string) {
    try {
      const response = await fetch(`/api/clicks/${encodeURIComponent(id)}`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { count } = await response.json();
      mergeCounts({ [id]: count });
    } catch (error) {
      console.error("클릭 저장 실패:", error);
    }
  }

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onOpen={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
