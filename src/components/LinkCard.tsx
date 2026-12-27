type Props = {
  title: string;
  url: string;
  count: number;
  onOpen: () => void;
};

export default function LinkCard({ title, url, count, onOpen }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOpen}
      onAuxClick={(event) => {
        // 가운데 버튼으로 새 탭을 여는 경우도 집계한다.
        if (event.button === 1) onOpen();
      }}
      className="glass-card relative flex min-h-16 w-full items-center justify-center rounded-3xl px-20 py-4 text-center font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-800 dark:focus-visible:outline-orange-200"
    >
      {title}
      <span className="absolute right-6 text-xs font-medium tabular-nums text-stone-600 dark:text-stone-300">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
