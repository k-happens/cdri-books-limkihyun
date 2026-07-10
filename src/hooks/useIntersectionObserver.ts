import { useEffect, useRef } from 'react'

interface UseIntersectionObserverOptions {
  /** 관찰 활성화 여부 (예: 다음 페이지가 있을 때만) */
  enabled?: boolean
  /** 뷰포트 진입 여유 마진 (미리 로드) */
  rootMargin?: string
}

/**
 * 대상 요소가 뷰포트에 들어오면 콜백을 실행하는 훅.
 * 반환한 ref를 감지할 sentinel 요소에 연결한다.
 */
export function useIntersectionObserver(
  onIntersect: () => void,
  { enabled = true, rootMargin = '0px' }: UseIntersectionObserverOptions = {},
) {
  const targetRef = useRef<HTMLDivElement | null>(null)
  const savedCallback = useRef(onIntersect)

  useEffect(() => {
    savedCallback.current = onIntersect
  }, [onIntersect])

  useEffect(() => {
    const el = targetRef.current
    if (!enabled || !el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          savedCallback.current()
        }
      },
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [enabled, rootMargin])

  return targetRef
}
