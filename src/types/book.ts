/** 카카오 도서 검색 API 응답 타입. */

/** 상세 검색 대상. 카카오 API `target` 파라미터 값과 매핑된다. */
export type SearchTarget = 'title' | 'person' | 'publisher'

/** 도서 1건 (카카오 `documents[]` 요소). */
export interface KakaoBook {
  title: string
  contents: string
  /** 다음 책 상세 페이지 URL (구매하기/상세 링크) */
  url: string
  isbn: string
  datetime: string
  authors: string[]
  publisher: string
  translators: string[]
  /** 정가 */
  price: number
  /** 할인가 (없으면 -1 또는 0) */
  sale_price: number
  thumbnail: string
  status: string
}

/** 응답 메타 정보. */
export interface KakaoBookMeta {
  /** 검색된 전체 문서 수 */
  total_count: number
  /** 노출 가능한 문서 수 */
  pageable_count: number
  /** 마지막 페이지 여부 */
  is_end: boolean
}

/** 도서 검색 응답. */
export interface KakaoBookResponse {
  meta: KakaoBookMeta
  documents: KakaoBook[]
}
