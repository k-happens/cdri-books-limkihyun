import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchBooks } from '../api/book'
import type { SearchTarget } from '../types/book'

export interface BookSearchParams {
  query: string
  /** 상세 검색 대상. 없으면 전체(통합) 검색. */
  target?: SearchTarget
}

/**
 * 도서 검색 무한 스크롤 쿼리.
 * 페이지 단위로 결과를 누적하고, meta.is_end로 마지막 페이지를 판별한다.
 */
export function useBookSearch({ query, target }: BookSearchParams) {
  const trimmed = query.trim()

  return useInfiniteQuery({
    queryKey: ['books', trimmed, target ?? 'all'],
    queryFn: ({ pageParam }) =>
      fetchBooks({ query: trimmed, page: pageParam, target }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.meta.is_end ? undefined : allPages.length + 1,
    enabled: trimmed.length > 0,
  })
}
