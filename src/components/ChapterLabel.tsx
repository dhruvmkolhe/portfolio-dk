type Props = { n: string; en: string; jp: string; className?: string }

const KANJI_NUM: Record<string, string> = {
  '01': '一',
  '02': '二',
  '03': '三',
  '04': '四',
  '05': '五',
  '06': '六',
  '07': '七',
}

export default function ChapterLabel({ n, en, jp, className = '' }: Props) {
  return (
    <div data-reveal="mask" className={`flex items-center gap-3 whitespace-nowrap text-[10px] uppercase tracking-[0.16em] sm:text-[11px] sm:tracking-[0.24em] ${className}`}>
      <span className="mask">
        <span className="mask-inner font-jp tracking-[0.12em]">第{KANJI_NUM[n]}章</span>
      </span>
      <span className="h-px w-5 shrink-0 bg-current opacity-40 sm:w-12" />
      <span className="mask">
        <span className="mask-inner">
          Chapter {n} — {en}
        </span>
      </span>
      <span className="mask hidden sm:block">
        <span className="mask-inner font-jp tracking-[0.12em] opacity-50">{jp}</span>
      </span>
    </div>
  )
}
