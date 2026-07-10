/** 숫자를 천 단위 콤마 문자열로 변환한다. (예: 13300 -> "13,300") */
export function formatPrice(price: number): string {
  return price.toLocaleString('ko-KR')
}
