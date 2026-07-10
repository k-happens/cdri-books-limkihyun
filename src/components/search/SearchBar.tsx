import { useState, type KeyboardEvent } from 'react'
import { FiSearch } from 'react-icons/fi'
import Button from '../common/Button'

interface SearchBarProps {
  /** Enter 입력 시 호출. 현재 입력값을 전달한다. */
  onSearch: (query: string) => void
}

/** 검색 입력창 + 상세검색 버튼. Enter로 검색을 실행한다. */
function SearchBar({ onSearch }: SearchBarProps) {
  const [value, setValue] = useState('')

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch(value)
    }
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative w-full max-w-[480px]">
        <FiSearch
          size={18}
          className="text-ink-subtle absolute top-1/2 left-4 -translate-y-1/2"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="검색어를 입력하세요"
          className="text-body2 text-ink placeholder:text-ink-subtle bg-lightgray h-12 w-full rounded-full pr-4 pl-11 outline-none"
        />
      </div>
      <Button variant="outline">상세검색</Button>
    </div>
  )
}

export default SearchBar
