"use client";

type Props = {
  id: string;
  title: string;
  url: string;
};

export default function LinkCard({ id, title, url }: Props) {
  // 집계에 실패해도 링크 이동에는 영향이 없도록 백그라운드로 보낸다.
  function recordClick() {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        // 가운데 버튼으로 새 탭을 여는 경우도 집계한다.
        if (event.button === 1) recordClick();
      }}
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-emerald-900/15 bg-white px-5 py-3 text-center font-medium transition-colors hover:border-emerald-700 hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-emerald-500 dark:hover:bg-stone-800"
    >
      {title}
    </a>
  );
}
