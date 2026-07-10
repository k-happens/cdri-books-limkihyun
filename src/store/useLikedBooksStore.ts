import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { KakaoBook } from '../types/book'

/** 도서 고유 키. isbn 우선, 없으면 상세 URL로 대체. */
export function getBookKey(book: KakaoBook): string {
  return book.isbn || book.url
}

interface LikedBooksState {
  /** 찜한 시점의 도서 데이터 스냅샷 목록 (최신순) */
  likedBooks: KakaoBook[]
  toggleLike: (book: KakaoBook) => void
}

/**
 * 찜 목록 스토어. 찜한 순간의 데이터를 스냅샷으로 저장하며(API와 상이할 수 있음),
 * localStorage에 영속화되어 브라우저 재시작 후에도 유지된다.
 */
export const useLikedBooksStore = create<LikedBooksState>()(
  persist(
    (set) => ({
      likedBooks: [],
      toggleLike: (book) =>
        set((state) => {
          const key = getBookKey(book)
          const exists = state.likedBooks.some((b) => getBookKey(b) === key)
          return {
            likedBooks: exists
              ? state.likedBooks.filter((b) => getBookKey(b) !== key)
              : [book, ...state.likedBooks],
          }
        }),
    }),
    { name: 'cdri-liked-books', version: 1 },
  ),
)
