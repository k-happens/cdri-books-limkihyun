import { useState, type KeyboardEvent } from 'react'
import { FiX } from 'react-icons/fi'
import Button from '../common/Button'
import type { SearchTarget } from '../../types/book'

interface DetailSearchPopoverProps {
  /** 검색하기 클릭 시 호출. 대상과 검색어를 전달한다. */
  onSubmit: (query: string, target: SearchTarget) => void
  onClose: () => void
}

const TARGET_OPTIONS: { value: SearchTarget; label: string }[] = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
]

/** 상세 검색 팝업: 검색 대상(제목/저자명/출판사) + 검색어. */
function DetailSearchPopover({ onSubmit, onClose }: DetailSearchPopoverProps) {
  const [target, setTarget] = useState<SearchTarget>('title')
  const [keyword, setKeyword] = useState('')

  const handleSubmit = () => {
    const trimmed = keyword.trim()
    if (!trimmed) return
    onSubmit(trimmed, target)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="border-gray absolute top-full right-0 z-20 mt-2 w-[360px] rounded-lg border bg-white p-4 shadow-lg">
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="text-ink-subtle hover:text-ink absolute top-3 right-3"
      >
        <FiX size={18} />
      </button>

      <div className="border-gray mt-6 flex items-center gap-3 border-b pb-2">
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value as SearchTarget)}
          className="text-body2 text-ink shrink-0 bg-transparent font-bold outline-none"
        >
          {TARGET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="검색어 입력"
          autoFocus
          className="text-body2 text-ink placeholder:text-ink-subtle flex-1 bg-transparent outline-none"
        />
      </div>

      <Button
        variant="primary"
        fullWidth
        onClick={handleSubmit}
        className="mt-4"
      >
        검색하기
      </Button>
    </div>
  )
}

export default DetailSearchPopover
