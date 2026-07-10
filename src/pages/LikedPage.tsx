import BookList from '../components/book/BookList'
import EmptyState from '../components/common/EmptyState'
import { useLikedBooksStore } from '../store/useLikedBooksStore'

function LikedPage() {
  const likedBooks = useLikedBooksStore((s) => s.likedBooks)

  return (
    <div className="mx-auto max-w-[960px] pt-14 pb-24">
      <h2 className="text-title3 text-ink">내가 찜한 책</h2>

      <p className="text-caption text-ink mt-4">
        찜한 책 <span className="ml-2">총 </span>
        <span className="text-primary">{likedBooks.length}</span>건
      </p>

      <div className="mt-4">
        {likedBooks.length > 0 ? (
          <BookList books={likedBooks} />
        ) : (
          <EmptyState message="찜한 책이 없습니다." />
        )}
      </div>
    </div>
  )
}

export default LikedPage
