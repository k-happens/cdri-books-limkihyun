import bookIcon from '../../assets/icon_book.png'

interface EmptyStateProps {
  /** 안내 문구 (예: "검색된 결과가 없습니다.") */
  message: string
}

/** 빈 상태 표시: 책 아이콘 + 안내 문구. */
function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-24">
      <img src={bookIcon} alt="" className="h-[72px] w-[72px]" />
      <p className="text-caption text-ink-muted">{message}</p>
    </div>
  )
}

export default EmptyState
