import filledHeart from '../../assets/heart-filled.png'
import outlineHeart from '../../assets/heart-outline.png'
import { cn } from '../../lib/cn'
import { getBookKey, useLikedBooksStore } from '../../store/useLikedBooksStore'
import type { KakaoBook } from '../../types/book'

interface LikeButtonProps {
  book: KakaoBook
  className?: string
}

/** 찜 토글 버튼. 찜 여부에 따라 하트 아이콘이 바뀐다. */
function LikeButton({ book, className }: LikeButtonProps) {
  const key = getBookKey(book)
  const liked = useLikedBooksStore((s) =>
    s.likedBooks.some((b) => getBookKey(b) === key),
  )
  const toggleLike = useLikedBooksStore((s) => s.toggleLike)

  return (
    <button
      type="button"
      aria-label={liked ? '찜 해제' : '찜하기'}
      aria-pressed={liked}
      onClick={() => toggleLike(book)}
      className={cn('transition-transform hover:scale-110', className)}
    >
      <img
        src={liked ? filledHeart : outlineHeart}
        alt=""
        className="h-7 w-7"
      />
    </button>
  )
}

export default LikeButton
