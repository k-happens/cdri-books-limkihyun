import { memo, useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'
import Button from '../common/Button'
import LikeButton from './LikeButton'
import { formatPrice } from '../../lib/format'
import type { KakaoBook } from '../../types/book'

interface BookRowProps {
  book: KakaoBook
}

/** 검색 결과 한 행. 상세보기 클릭 시 아코디언으로 펼쳐진다. */
function BookRow({ book }: BookRowProps) {
  const [expanded, setExpanded] = useState(false)

  const authorText = book.authors.join(', ')
  const hasDiscount = book.sale_price > 0 && book.sale_price < book.price
  const displayPrice = hasDiscount ? book.sale_price : book.price

  const handleBuy = () => {
    window.open(book.url, '_blank', 'noopener,noreferrer')
  }

  if (expanded) {
    return (
      <div className="border-gray flex gap-6 border-b py-6">
        <div className="relative shrink-0">
          <img
            src={book.thumbnail}
            alt=""
            loading="lazy"
            decoding="async"
            className="bg-lightgray h-[210px] w-[150px] rounded object-cover"
          />
          <LikeButton book={book} className="absolute top-2 right-2" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-title3 text-ink">{book.title}</span>
              <span className="text-body2 text-ink-muted">{authorText}</span>
            </div>
            <Button
              variant="secondary"
              onClick={() => setExpanded(false)}
              className="text-caption shrink-0"
            >
              상세보기
              <FiChevronUp size={16} />
            </Button>
          </div>

          <div className="mt-5 flex flex-1 gap-6">
            <div className="min-w-0 flex-1">
              <p className="text-body2 text-ink font-bold">책 소개</p>
              <p className="text-body2 text-ink-muted mt-3 whitespace-pre-line">
                {book.contents}
              </p>
            </div>

            <div className="flex w-[220px] shrink-0 flex-col justify-end gap-4">
              <div className="text-right">
                {hasDiscount && (
                  <p className="text-ink-subtle text-right">
                    <span className="text-[10px]/[22px] font-medium">
                      원가{' '}
                    </span>
                    <span className="text-ink text-[18px]/[26px] font-[350] line-through">
                      {formatPrice(book.price)}원
                    </span>
                  </p>
                )}
                <p className="text-title3 text-ink mt-1">
                  {hasDiscount && (
                    <span className="text-ink-muted mr-2 text-[10px]/[22px] font-medium">
                      할인가
                    </span>
                  )}
                  {formatPrice(displayPrice)}원
                </p>
              </div>
              <Button variant="primary" fullWidth onClick={handleBuy}>
                구매하기
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="border-gray flex items-center gap-6 border-b py-4">
      <img
        src={book.thumbnail}
        alt=""
        loading="lazy"
        decoding="async"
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
      <Button
        variant="secondary"
        onClick={() => setExpanded(true)}
        className="text-caption shrink-0"
      >
        상세보기
        <FiChevronDown size={16} />
      </Button>
    </div>
  )
}

export default memo(BookRow)
