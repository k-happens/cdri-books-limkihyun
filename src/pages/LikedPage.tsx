import { useCallback, useState } from 'react'
import BookList from '../components/book/BookList'
import EmptyState from '../components/common/EmptyState'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { useLikedBooksStore } from '../store/useLikedBooksStore'

/** 페이지당 노출 개수 (검색 결과와 동일하게 10개 단위). */
const PAGE_SIZE = 10

function LikedPage() {
  const likedBooks = useLikedBooksStore((s) => s.likedBooks)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const displayed = likedBooks.slice(0, visibleCount)
  const hasMore = visibleCount < likedBooks.length

  const loadMore = useCallback(() => {
    setVisibleCount((count) => count + PAGE_SIZE)
  }, [])

  const loadMoreRef = useIntersectionObserver(loadMore, {
    enabled: hasMore,
    rootMargin: '200px',
  })

  return (
    <div className="mx-auto max-w-[960px] pt-14 pb-24">
      <h2 className="text-title3 text-ink">내가 찜한 책</h2>

      <p className="text-caption text-ink mt-4">
        찜한 책 <span className="ml-2">총 </span>
        <span className="text-primary">{likedBooks.length}</span>건
      </p>

      <div className="mt-4">
        {likedBooks.length > 0 ? (
          <>
            <BookList books={displayed} />
            <div ref={loadMoreRef} aria-hidden />
          </>
        ) : (
          <EmptyState message="찜한 책이 없습니다." />
        )}
      </div>
    </div>
  )
}

export default LikedPage
