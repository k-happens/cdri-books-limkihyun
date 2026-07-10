import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import Button from '../common/Button'
import DetailSearchPopover from './DetailSearchPopover'
import { useSearchHistoryStore } from '../../store/useSearchHistoryStore'
import type { SearchTarget } from '../../types/book'

interface SearchBarProps {
  /** 검색 실행. target이 있으면 상세검색, 없으면 전체검색. */
  onSearch: (query: string, target?: SearchTarget) => void
}

/** 검색 입력창 + 검색 기록 드롭다운 + 상세검색 팝업. */
function SearchBar({ onSearch }: SearchBarProps) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)
  // 상세검색 팝업 필드 초기화용 리마운트 키 (전체검색 시 상세 조건 초기화)
  const [detailKey, setDetailKey] = useState(0)
  const historyRef = useRef<HTMLDivElement>(null)
  const detailRef = useRef<HTMLDivElement>(null)

  const history = useSearchHistoryStore((s) => s.history)
  const addHistory = useSearchHistoryStore((s) => s.addHistory)
  const removeHistory = useSearchHistoryStore((s) => s.removeHistory)

  /** 전체(통합) 검색 실행. */
  const runFullSearch = (keyword: string) => {
    const trimmed = keyword.trim()
    if (!trimmed) return
    setValue(trimmed)
    addHistory(trimmed)
    onSearch(trimmed)
    setFocused(false)
    setDetailOpen(false)
    setDetailKey((k) => k + 1) // 상세검색 조건 초기화
  }

  /** 상세 검색 실행. 전체검색 입력은 초기화한다. */
  const runDetailSearch = (keyword: string, target: SearchTarget) => {
    setValue('')
    onSearch(keyword, target)
    setDetailOpen(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') runFullSearch(value)
  }

  // 바깥 클릭 시 기록 드롭다운 닫기
  useEffect(() => {
    if (!focused) return
    const onDocMouseDown = (e: MouseEvent) => {
      if (!historyRef.current?.contains(e.target as Node)) setFocused(false)
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [focused])

  // 바깥 클릭 시 상세검색 팝업 닫기
  useEffect(() => {
    if (!detailOpen) return
    const onDocMouseDown = (e: MouseEvent) => {
      if (!detailRef.current?.contains(e.target as Node)) setDetailOpen(false)
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [detailOpen])

  const showHistory = focused && history.length > 0

  return (
    <div className="flex items-center gap-3">
      <div ref={historyRef} className="relative w-full max-w-[480px]">
        <FiSearch
          size={18}
          className="text-ink-subtle pointer-events-none absolute top-[22px] left-4 -translate-y-1/2"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          placeholder="검색어를 입력하세요"
          className="text-body2 text-ink placeholder:text-ink-subtle bg-lightgray h-11 w-full rounded-full pr-4 pl-11 outline-none"
        />

        {showHistory && (
          <ul className="bg-lightgray absolute top-full right-0 left-0 z-10 mt-2 overflow-hidden rounded-2xl py-2">
            {history.map((keyword) => (
              <li key={keyword}>
                <div className="flex items-center justify-between px-5 py-2 hover:bg-black/5">
                  <button
                    type="button"
                    className="text-body2 text-ink flex-1 text-left"
                    onClick={() => runFullSearch(keyword)}
                  >
                    {keyword}
                  </button>
                  <button
                    type="button"
                    aria-label="검색 기록 삭제"
                    className="text-ink-subtle hover:text-ink ml-2"
                    onClick={() => removeHistory(keyword)}
                  >
                    <FiX size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div ref={detailRef} className="relative">
        <Button variant="outline" onClick={() => setDetailOpen((o) => !o)}>
          상세검색
        </Button>
        {detailOpen && (
          <DetailSearchPopover
            key={detailKey}
            onSubmit={runDetailSearch}
            onClose={() => setDetailOpen(false)}
          />
        )}
      </div>
    </div>
  )
}

export default SearchBar
