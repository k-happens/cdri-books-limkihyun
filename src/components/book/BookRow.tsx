import { FiChevronDown } from 'react-icons/fi'
import Button from '../common/Button'
import { formatPrice } from '../../lib/format'
import type { KakaoBook } from '../../types/book'

interface BookRowProps {
  book: KakaoBook
}

/** 검색 결과 리스트의 한 행(접힌 상태). 상세보기 아코디언은 10단계에서 확장한다. */
function BookRow({ book }: BookRowProps) {
  const authorText = book.authors.join(', ')

  const handleBuy = () => {
    window.open(book.url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="border-gray flex items-center gap-6 border-b py-4">
      <img
        src={book.thumbnail}
        alt=""
        className="bg-lightgray h-16 w-12 shrink-0 rounded-sm object-cover"
      />
      <div className="flex flex-1 items-center gap-3 overflow-hidden">
        <span className="text-title3 text-ink truncate">{book.title}</span>
        <span className="text-body2 text-ink-muted truncate">{authorText}</span>
      </div>
      <span className="text-title3 text-ink shrink-0">
        {formatPrice(book.price)}원
      </span>
      <Button variant="primary" onClick={handleBuy} className="shrink-0 px-6">
        구매하기
      </Button>
      <Button variant="secondary" className="text-caption shrink-0">
        상세보기
        <FiChevronDown size={16} />
      </Button>
    </div>
  )
}

export default BookRow
