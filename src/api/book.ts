import { kakaoClient } from './kakaoClient'
import type { KakaoBookResponse, SearchTarget } from '../types/book'

/** 페이지당 결과 수 (디자인: 10개 단위 무한 스크롤). */
export const BOOKS_PAGE_SIZE = 10

export interface FetchBooksParams {
  query: string
  page?: number
  size?: number
  /** 상세 검색 대상. 없으면 전체(통합) 검색. */
  target?: SearchTarget
}

/** 카카오 도서 검색 API 호출. */
export async function fetchBooks({
  query,
  page = 1,
  size = BOOKS_PAGE_SIZE,
  target,
}: FetchBooksParams): Promise<KakaoBookResponse> {
  const { data } = await kakaoClient.get<KakaoBookResponse>('/v3/search/book', {
    params: {
      query,
      page,
      size,
      ...(target ? { target } : {}),
    },
  })
  return data
}
