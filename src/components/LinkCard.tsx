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
      className="glass-card flex min-h-16 w-full items-center justify-center rounded-3xl px-6 py-4 text-center font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-800 dark:focus-visible:outline-orange-200"
    >
      {title}
    </a>
  );
}
