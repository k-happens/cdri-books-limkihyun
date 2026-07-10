import { useCallback, useState } from 'react'
import SearchBar from '../components/search/SearchBar'
import BookList from '../components/book/BookList'
import EmptyState from '../components/common/EmptyState'
import { useBookSearch } from '../hooks/useBookSearch'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import type { SearchTarget } from '../types/book'

interface SearchCondition {
  query: string
  target?: SearchTarget
}

function SearchPage() {
  const [condition, setCondition] = useState<SearchCondition>({ query: '' })
  const handleSearch = useCallback((query: string, target?: SearchTarget) => {
    setCondition({ query, target })
  }, [])

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useBookSearch(condition)

  const books = data?.pages.flatMap((page) => page.documents) ?? []
  const totalCount = data?.pages[0]?.meta.total_count ?? 0

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  const loadMoreRef = useIntersectionObserver(loadMore, {
    enabled: hasNextPage,
    rootMargin: '200px',
  })

  return (
    <div className="mx-auto max-w-[960px] pt-14 pb-24">
      <h2 className="text-title3 text-ink">도서 검색</h2>

      <div className="mt-4">
        <SearchBar onSearch={handleSearch} />
      </div>

      <p className="text-caption text-ink mt-4">
        도서 검색 결과 <span className="ml-2">총 </span>
        <span className="text-primary">{totalCount}</span>건
      </p>

      <div className="mt-4">
        {isError ? (
          <p className="text-caption text-ink-muted py-24 text-center">
            검색 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.
          </p>
        ) : books.length > 0 ? (
          <>
            <BookList books={books} />
            <div ref={loadMoreRef} aria-hidden />
            {isFetchingNextPage && (
              <p className="text-caption text-ink-subtle py-4 text-center">
                불러오는 중...
              </p>
            )}
          </>
        ) : isLoading ? (
          <p className="text-caption text-ink-subtle py-24 text-center">
            검색 중...
          </p>
        ) : (
          <EmptyState message="검색된 결과가 없습니다." />
        )}
      </div>
    </div>
  )
}

export default SearchPage
