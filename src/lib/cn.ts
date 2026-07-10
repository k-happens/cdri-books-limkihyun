import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/*
 * Tailwind v4 `@theme`의 커스텀 토큰을 tailwind-merge가 올바른 그룹으로 인식하도록 확장한다.
 * 기본 tailwind-merge는 커스텀 유틸을 몰라 text-caption(크기)과 text-ink-muted(색)를
 * 같은 text-* 그룹으로 오인해 하나를 지운다. 크기/색 그룹을 명시해 충돌을 막는다.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'title1',
            'title2',
            'title3',
            'body1',
            'body2',
            'caption',
            'small',
          ],
        },
      ],
      'text-color': [
        {
          text: [
            'ink',
            'ink-muted',
            'ink-subtle',
            'primary',
            'red',
            'gray',
            'lightgray',
            'black',
            'white',
          ],
        },
      ],
    },
  },
})

/** 조건부 클래스 병합 유틸 (clsx + tailwind-merge, 커스텀 토큰 인식). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
