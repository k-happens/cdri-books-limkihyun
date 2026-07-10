import { useState } from 'react'
import SearchBar from '../components/search/SearchBar'
import BookList from '../components/book/BookList'
import EmptyState from '../components/common/EmptyState'
import { useBookSearch } from '../hooks/useBookSearch'

function SearchPage() {
  const [query, setQuery] = useState('')
  const { data } = useBookSearch({ query })

  const books = data?.pages.flatMap((page) => page.documents) ?? []
  const totalCount = data?.pages[0]?.meta.total_count ?? 0

  return (
    <div className="mx-auto max-w-[680px] pt-14 pb-24">
      <h2 className="text-title3 text-ink">도서 검색</h2>

      <div className="mt-4">
        <SearchBar onSearch={setQuery} />
      </div>

      <p className="text-caption text-ink mt-4">
        도서 검색 결과 <span className="ml-2">총 </span>
        <span className="text-primary">{totalCount}</span>건
      </p>

      <div className="mt-4">
        {books.length > 0 ? (
          <BookList books={books} />
        ) : (
          <EmptyState message="검색된 결과가 없습니다." />
        )}
      </div>
    </div>
  )
}

export default SearchPage
